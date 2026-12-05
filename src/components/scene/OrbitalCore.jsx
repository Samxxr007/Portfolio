import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A sculptural laptop / systems artifact: software is the work, the signal ring
 * represents connected services, and the little nodes represent active systems.
 */
export default function OrbitalCore({ reducedMotion = false, progressRef }) {
    const groupRef = useRef(null);
    const screenRef = useRef(null);
    const keyboardRef = useRef(null);
    const boardRef = useRef(null);
    const batteryRef = useRef(null);
    const shellRef = useRef(null);
    const orbitRef = useRef(null);
    const explode = useRef(0);
    // A time-driven turntable. Pointer movement and scroll do not affect the
    // rotation; it continues smoothly whenever the hero is on screen.
    const turn = useRef(-0.38);

    const materials = useMemo(() => ({
        shell: new THREE.MeshStandardMaterial({ color: "#C8C3B9", roughness: 0.35, metalness: 0.48 }),
        bezel: new THREE.MeshStandardMaterial({ color: "#20211F", roughness: 0.32, metalness: 0.25 }),
        display: new THREE.MeshStandardMaterial({ color: "#111412", roughness: 0.28, metalness: 0.12, emissive: "#080B09", emissiveIntensity: 0.4 }),
        keybed: new THREE.MeshStandardMaterial({ color: "#30312E", roughness: 0.6, metalness: 0.2 }),
        key: new THREE.MeshStandardMaterial({ color: "#9F9B92", roughness: 0.55, metalness: 0.28 }),
        code: new THREE.MeshStandardMaterial({ color: "#F5F1E8", roughness: 0.45, emissive: "#77736A", emissiveIntensity: 0.12 }),
        codeMuted: new THREE.MeshStandardMaterial({ color: "#777C71", roughness: 0.5 }),
        signal: new THREE.MeshStandardMaterial({ color: "#FF4F2B", roughness: 0.22, metalness: 0.35, emissive: "#6D1605", emissiveIntensity: 0.28 }),
        pcb: new THREE.MeshStandardMaterial({ color: "#244C43", roughness: 0.54, metalness: 0.2 }),
        copper: new THREE.MeshStandardMaterial({ color: "#DBA45E", roughness: 0.34, metalness: 0.65 }),
        chip: new THREE.MeshStandardMaterial({ color: "#25292D", roughness: 0.36, metalness: 0.38 }),
        battery: new THREE.MeshStandardMaterial({ color: "#626D77", roughness: 0.49, metalness: 0.45 }),
        node: new THREE.MeshStandardMaterial({ color: "#F5F1E8", roughness: 0.26, metalness: 0.25, emissive: "#F5F1E8", emissiveIntensity: 0.12 }),
    }), []);

    const keyPositions = useMemo(() => {
        const positions = [];
        for (let row = 0; row < 4; row += 1) {
            const cols = row === 3 ? 8 : 11;
            for (let col = 0; col < cols; col += 1) {
                const spacing = 1.82 / (cols - 1);
                positions.push({
                    key: `${row}-${col}`,
                    x: (col - (cols - 1) / 2) * spacing,
                    z: 0.10 + row * 0.18,
                    width: row === 3 ? 0.13 : 0.105,
                });
            }
        }
        return positions;
    }, []);

    const codeLines = useMemo(() => ([
        { x: -0.76, y: 0.72, w: 0.66, material: "signal" },
        { x: -0.53, y: 0.51, w: 1.08, material: "code" },
        { x: -0.60, y: 0.31, w: 0.92, material: "muted" },
        { x: -0.51, y: 0.11, w: 0.80, material: "code" },
        { x: -0.58, y: -0.09, w: 1.03, material: "muted" },
        { x: -0.70, y: -0.29, w: 0.56, material: "signal" },
        { x: -0.48, y: -0.49, w: 0.88, material: "code" },
    ]), []);

    const orbitGeometry = useMemo(() => {
        const points = [
            new THREE.Vector3(-1.65, -0.48, 0.25),
            new THREE.Vector3(-1.56, 0.74, -0.45),
            new THREE.Vector3(-0.76, 1.58, -0.6),
            new THREE.Vector3(0.42, 1.74, -0.35),
            new THREE.Vector3(1.48, 1.02, 0.05),
            new THREE.Vector3(1.7, -0.26, 0.42),
            new THREE.Vector3(0.94, -1.28, 0.55),
            new THREE.Vector3(-0.28, -1.58, 0.28),
            new THREE.Vector3(-1.34, -1.08, -0.12),
        ];
        const curve = new THREE.CatmullRomCurve3(points, true, "centripetal", 0.5);
        return new THREE.TubeGeometry(curve, 180, 0.035, 10, true);
    }, []);

    useEffect(() => () => {
        orbitGeometry.dispose();
        Object.values(materials).forEach((material) => material.dispose());
    }, [materials, orbitGeometry]);

    useFrame((state, delta) => {
        const group = groupRef.current;
        if (!group) return;

        const target = reducedMotion ? 0 : THREE.MathUtils.smoothstep(progressRef?.current ?? 0, .11, .78);
        const dt = Math.min(delta, .05);
        explode.current = reducedMotion ? 0 : THREE.MathUtils.damp(explode.current, target, 8, dt);
        const p = explode.current;

        if (!reducedMotion) turn.current = (turn.current + dt * .40) % (Math.PI * 2);
        group.rotation.set(reducedMotion ? .06 : .12 + .18 * p, reducedMotion ? -.16 : turn.current, -.055);
        group.position.y = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * .68) * .035;
        screenRef.current.position.set(0, .53 * p, -.22 * p);
        keyboardRef.current.position.y = .22 * p;
        boardRef.current.position.y = -.35 * p;
        boardRef.current.visible = p > .025;
        batteryRef.current.position.y = -.73 * p;
        batteryRef.current.visible = p > .025;
        shellRef.current.position.y = -1.08 * p;
        orbitRef.current.scale.setScalar(1 + .14 * p);

        // True scroll-directed camera truck, elevation and dolly. The turntable
        // angle is independent of camera motion and never follows the pointer.
        const shot = reducedMotion ? 0 : progressRef?.current ?? 0;
        const camera = state.camera;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, -.42 * shot, 6, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, .1 + 1.12 * shot, 6, dt);
        // Fit the rotating silhouette in both landscape and narrow canvases.
        const fit = Math.max(1, 1.05 / (state.size.width / Math.max(1, state.size.height)));
        camera.position.z = THREE.MathUtils.damp(camera.position.z, (6.45 + 1.95 * p) * fit, 7, dt);
        camera.lookAt(0, -.27 * p, 0);
    });

    const lineMaterial = (name) => {
        if (name === "signal") return materials.signal;
        if (name === "muted") return materials.codeMuted;
        return materials.code;
    };

    return (
        <group ref={groupRef} position={[0, 0, 0]} scale={[1.12, 1.12, 1.12]}>
            {/* Screen shell and inset display */}
            <group ref={screenRef}>
            <mesh material={materials.bezel} position={[0, 0.24, -0.08]} castShadow receiveShadow>
                <boxGeometry args={[2.28, 1.58, 0.12]} />
            </mesh>
            <mesh material={materials.display} position={[0, 0.24, -0.013]}>
                <boxGeometry args={[2.12, 1.42, 0.018]} />
            </mesh>

            {/* Minimal code lines: a symbolic glimpse of the system being built */}
            {codeLines.map((line) => (
                <mesh key={line.y} material={lineMaterial(line.material)} position={[line.x + line.w / 2, line.y, 0.002]}>
                    <boxGeometry args={[line.w, 0.035, 0.012]} />
                </mesh>
            ))}
            {[0, 1, 2].map((dot) => (
                <mesh key={dot} material={dot === 0 ? materials.signal : materials.codeMuted} position={[-0.93 + dot * 0.12, 0.83, 0.002]}>
                    <sphereGeometry args={[0.026, 12, 12]} />
                </mesh>
            ))}
            <mesh material={materials.key} position={[0, 0.83, 0.002]}>
                <boxGeometry args={[0.46, 0.024, 0.012]} />
            </mesh>

            </group>

            {/* Bottom housing separates from the keyboard and internal assembly. */}
            <group ref={shellRef}>
            <mesh material={materials.shell} position={[0, -0.58, 0.45]} rotation={[-0.04, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.52, 0.14, 1.48]} />
            </mesh>
            </group>
            <group ref={keyboardRef}>
            <mesh material={materials.shell} position={[0,-.52,.45]} castShadow receiveShadow><boxGeometry args={[2.48,.045,1.44]} /></mesh>
            <mesh material={materials.keybed} position={[0, -0.497, 0.31]}>
                <boxGeometry args={[2.05, 0.02, 0.76]} />
            </mesh>
            {keyPositions.map((key) => (
                <mesh key={key.key} material={materials.key} position={[key.x, -0.482, key.z]}>
                    <boxGeometry args={[key.width, 0.018, 0.09]} />
                </mesh>
            ))}
            <mesh material={materials.bezel} position={[0, -0.493, 0.83]}>
                <boxGeometry args={[0.58, 0.018, 0.32]} />
            </mesh>
            <mesh material={materials.signal} position={[0, -0.501, -0.18]}>
                <boxGeometry args={[0.62, 0.016, 0.04]} />
            </mesh>

            </group>

            {/* Conceptual hardware, visible only when the original shell separates. */}
            <group ref={boardRef} visible={false}>
                <mesh material={materials.pcb} position={[0,-.57,.26]} castShadow receiveShadow><boxGeometry args={[2.19,.055,.94]} /></mesh>
                <mesh material={materials.copper} position={[-.59,-.51,.14]} castShadow><boxGeometry args={[.56,.055,.56]} /></mesh>
                <mesh material={materials.chip} position={[-.59,-.465,.14]} castShadow><boxGeometry args={[.40,.045,.40]} /></mesh>
                {[0,1,2,3,4,5].map(i => <mesh key={i} material={materials.copper} position={[.02+i*.075,-.532,.14]}><boxGeometry args={[.043,.012,.62]} /></mesh>)}
                {[0,1].map(i => <group key={i} position={[.61,-.51,-.025+i*.36]}>
                    <mesh material={materials.pcb} castShadow><boxGeometry args={[.68,.032,.27]} /></mesh>
                    {[0,1,2].map(j => <mesh key={j} position={[-.21+j*.21,.025,0]} material={materials.chip}><boxGeometry args={[.15,.03,.18]} /></mesh>)}
                </group>)}
                {Array.from({length:9},(_,i)=><mesh key={i} material={materials.copper} position={[-.98+i*.24,-.534,.64]}><boxGeometry args={[.1,.012,.035]} /></mesh>)}
                <mesh material={materials.key} position={[-.78,-.515,-.14]}><boxGeometry args={[.42,.04,.1]} /></mesh>
            </group>
            <group ref={batteryRef} visible={false}>
                <mesh position={[0,-.58,.45]} material={materials.bezel} castShadow receiveShadow><boxGeometry args={[2.21,.04,1.10]} /></mesh>
                {[-.69,0,.69].map(x=><mesh key={x} position={[x,-.535,.52]} material={materials.battery} castShadow><boxGeometry args={[.64,.065,.83]} /></mesh>)}
                <mesh position={[0,-.492,.52]} material={materials.signal}><boxGeometry args={[.095,.012,.24]} /></mesh>
            </group>

            {/* The continuous orange route ties the separate pieces into one system */}
            <group ref={orbitRef}>
            <mesh geometry={orbitGeometry} material={materials.signal} castShadow />
            {[[-1.48, 0.74, -0.4], [1.52, 0.86, 0.05], [0.92, -1.22, 0.5]].map((point, index) => (
                <group key={index} position={point}>
                    <mesh material={materials.node}>
                        <sphereGeometry args={[0.075, 20, 20]} />
                    </mesh>
                    <mesh material={materials.signal} position={[0, 0, 0.06]}>
                        <sphereGeometry args={[0.025, 12, 12]} />
                    </mesh>
                </group>
            ))}
            </group>
        </group>
    );
}
