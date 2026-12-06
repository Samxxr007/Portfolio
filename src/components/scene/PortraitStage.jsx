import { useEffect, useRef } from "react";
import * as THREE from "three";

// A photo-aligned, artist-authored depth field drives actual mesh displacement.
// The original portrait is sampled unchanged; lighting and grain are rendered.
const vertexShader = `
    uniform sampler2D uDepth;
    varying vec2 vUv;
    void main() {
        vUv = uv;
        vec3 p = position;
        p.z += (texture2D(uDepth, uv).r - .18) * .23;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
    }
`;
const fragmentShader = `
    uniform sampler2D uPhoto;
    uniform sampler2D uDepth;
    uniform float uTime;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main() {
        vec3 photo = texture2D(uPhoto, vUv).rgb;
        float gray = dot(photo,vec3(.299,.587,.114));
        gray = clamp((gray-.5)*1.12+.5,0.,1.)*.91;
        float here = texture2D(uDepth,vUv).r;
        float right = texture2D(uDepth,vUv+vec2(.009,0.)).r;
        float rim = clamp((here-right)*3.8,0.,.6)*smoothstep(.36,.72,vUv.x)*smoothstep(.15,.35,gray);
        float grain = (hash(gl_FragCoord.xy+floor(uTime*15.)*17.)-.5)*.035;
        vec3 color = vec3(gray+grain) + vec3(1.,.28,.10)*rim*.25;
        gl_FragColor = vec4(clamp(color,0.,1.),1.);
    }
`;

export default function PortraitStage({ began, started }) {
    const mountRef = useRef(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return undefined;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
        } catch {
            return undefined; // The actual photograph is always underneath.
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
        renderer.setClearColor("#101010");
        renderer.domElement.setAttribute("aria-hidden", "true");
        mount.appendChild(renderer.domElement);

        let active = true, frame = 0, geometry, material, photo, depth;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, .1, 20);
        const plane = new THREE.Mesh();
        const pointer = new THREE.Vector2();
        const smoothed = new THREE.Vector2();
        const baseZ = 3.6;
        let last = performance.now(), side = 1;
        const move = e => {
            if (e.pointerType === "touch" || started.current) return;
            pointer.set((e.clientX / Math.max(1, window.innerWidth) - .5) * 2, (.5 - e.clientY / Math.max(1, window.innerHeight)) * 2);
        };
        const rest = () => pointer.set(0, 0);
        const lose = event => {
            event.preventDefault();
            mount.dataset.ready = "false";
            active = false;
            cancelAnimationFrame(frame);
        };
        const resize = () => {
            const w = mount.clientWidth, h = mount.clientHeight;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            const visibleH = 2 * baseZ * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            side = Math.max(visibleH * camera.aspect, visibleH) * 1.16;
            plane.scale.set(side, side, 1);
            plane.position.y = -(side - visibleH) * (window.innerWidth <= 700 ? .28 : .18);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(mount);
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("blur", rest);
        document.documentElement.addEventListener("pointerleave", rest);
        renderer.domElement.addEventListener("webglcontextlost", lose);
        resize();

        const loader = new THREE.TextureLoader();
        const texturePromise = (url, assign) => loader.loadAsync(url).then(texture => {
            if (!active) { texture.dispose(); return null; }
            assign(texture);
            texture.colorSpace = THREE.NoColorSpace;
            return texture;
        });
        Promise.all([
            texturePromise("/profile.jpg", t => { photo = t; }),
            texturePromise("/portrait-depth.svg", t => { depth = t; }),
        ]).then(([image, field]) => {
            if (!active || !image || !field) return;
            geometry = new THREE.PlaneGeometry(1, 1, 128, 128);
            material = new THREE.ShaderMaterial({
                uniforms: { uPhoto: { value: image }, uDepth: { value: field }, uTime: { value: 0 } },
                vertexShader, fragmentShader, depthTest: true, depthWrite: true,
            });
            plane.geometry = geometry;
            plane.material = material;
            scene.add(plane);
            resize();
            const render = now => {
                if (!active) return;
                const dt = Math.min(.05, (now - last) / 1000);
                last = now;
                const raw = started.current ? THREE.MathUtils.clamp((now - began.current) / 1110, 0, 1) : 0;
                const dolly = THREE.MathUtils.smootherstep(raw, 0, 1);
                const decay = 1 - Math.exp(-dt * 5);
                smoothed.lerp(started.current ? restPointer : pointer, decay);
                const aimX = -.075 * side * dolly;
                const aimY = (plane.position.y + .17 * side) * dolly;
                camera.position.set(smoothed.x * .115 * (1-dolly) + aimX, smoothed.y * .065 * (1-dolly) + aimY, THREE.MathUtils.lerp(baseZ, 1.52, dolly));
                camera.lookAt(aimX + smoothed.x*.019*(1-dolly), aimY + smoothed.y*.016*(1-dolly), 0);
                material.uniforms.uTime.value = now * .001;
                renderer.render(scene, camera);
                if (mount.dataset.ready !== "true") mount.dataset.ready = "true";
                frame = requestAnimationFrame(render);
            };
            const restPointer = new THREE.Vector2();
            frame = requestAnimationFrame(render);
        }).catch(() => { mount.dataset.ready = "false"; });

        return () => {
            active = false;
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("pointermove", move);
            window.removeEventListener("blur", rest);
            document.documentElement.removeEventListener("pointerleave", rest);
            renderer.domElement.removeEventListener("webglcontextlost", lose);
            geometry?.dispose(); material?.dispose(); photo?.dispose(); depth?.dispose();
            renderer.dispose();
            renderer.forceContextLoss();
            renderer.domElement.remove();
            mount.dataset.ready = "false";
        };
    }, [began, started]);

    return <div ref={mountRef} className="entry-portrait-stage" data-ready="false" aria-hidden="true" />;
}
