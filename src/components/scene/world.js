import * as THREE from "three";
import { projectModel, signalCore } from "./exhibits";
import { exhibits } from "../../data/exhibition";

function studioEnvironment(renderer) {
  // Five rectangular softboxes and a dark horizon give the metal a legible edge.
  const w = 160, h = 80, pixels = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h;
    let light = v > 0.52 ? 0.62 : 0.18;
    if (v > 0.73 || (u > 0.07 && u < 0.24 && v > 0.48)) light = 3;
    if (u > 0.63 && u < 0.70 && v > 0.26) light = 5;
    if (v > 0.35 && v < 0.42) light = 0.04;
    if (u > 0.36 && u < 0.39 && v > 0.43) light = 2.5;
    pixels.set([light, light * 0.97, light * 0.94, 1], (y * w + x) * 4);
  }
  const texture = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.FloatType);
  texture.mapping = THREE.EquirectangularReflectionMapping; texture.needsUpdate = true;
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(texture);
  generator.dispose(); texture.dispose();
  return target;
}

export function mountWorld(state) {
  const slots = [...document.querySelectorAll("[data-scene]")];
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return () => {};
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const env = studioEnvironment(renderer);
  const scene = new THREE.Scene();
  scene.environment = env.texture;
  const key = new THREE.DirectionalLight(0xfff5e5, 2.7); key.position.set(-3, 4, 5);
  const fill = new THREE.DirectionalLight(0xd9e6ff, 1.3); fill.position.set(4, -1, 3);
  scene.add(key, fill, new THREE.AmbientLight(0xffffff, 0.65));
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 120);
  const core = signalCore(innerWidth <= 640);
  const gallery = new THREE.Group(), models = new Map();
  scene.add(core, gallery);
  let frame = 0, slot = null, lost = false, last = 0, time = 0, spread = 0;
  let cameraX = state.current.index * 5, dragX = 0, dragStart = null;
  let aimX = 0, aimY = 0, yaw = 0, pitch = 0, width = 0, height = 0;
  let slow = 0, ratio = Math.min(devicePixelRatio, innerWidth <= 640 ? 1.35 : 1.6);
  let resting = false;
  const visible = new Map();
  function wake() {
    if (!frame && !lost && !document.hidden) frame = requestAnimationFrame(render);
  }
  function chooseSlot() {
    let best = null, largest = 0;
    for (const item of slots) {
      const amount = visible.get(item) ?? 0;
      if (amount > largest) { largest = amount; best = item; }
    }
    if (best !== slot) {
      slot?.classList.remove("ready");
      slot = best; width = 0; aimX = aimY = dragX = yaw = pitch = 0;
      if (slot) slot.appendChild(canvas);
      else canvas.remove();
    }
    wake();
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => visible.set(entry.target, entry.intersectionRatio));
    chooseSlot();
  }, { threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] });
  const sizes = new ResizeObserver(wake);
  slots.forEach(el => { observer.observe(el); sizes.observe(el); });

  function getModel(index) {
    if (!models.has(index)) {
      const holder = new THREE.Group();
      holder.position.x = index * 5;
      holder.add(projectModel(exhibits[index], index));
      gallery.add(holder); models.set(index, holder);
    }
    return models.get(index);
  }
  function render(now) {
    frame = 0;
    if (!slot || lost || document.hidden) return;
    const opts = state.current, still = opts.still;
    const dt = Math.min((now - (last || now)) / 1000, 0.1);
    if (!still && !resting && dt > 0.048) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 6 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.75); width = 0; slow = 0; }
    last = now; time += still ? 0 : dt;
    const rect = slot.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (width !== rect.width || height !== rect.height) {
      width = rect.width; height = rect.height;
      renderer.setPixelRatio(ratio); renderer.setSize(width, height, false);
      camera.aspect = width / height; camera.updateProjectionMatrix();
    }
    const inGallery = slot.dataset.scene === "gallery";
    const closing = slot.dataset.scene === "contact";
    core.visible = !inGallery; gallery.visible = inGallery;
    const ease = still ? 1 : 1 - Math.exp(-8 * Math.max(dt, 0.008));
    yaw += ((still ? 0 : aimX + dragX) - yaw) * ease;
    pitch += ((still ? 0 : aimY) - pitch) * ease;
    const scroll = still ? 0 : THREE.MathUtils.clamp((innerHeight * 0.48 - rect.top - height / 2) / innerHeight, -1, 1);
    const compact = innerWidth <= 640;
    const fit = Math.max(inGallery ? 3.22 : 3.30, (inGallery ? (compact ? 4.45 : 3.95) : 4.05) / camera.aspect);
    const distance = fit / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    if (inGallery) {
      const workRect = slot.closest("#projects")?.getBoundingClientRect();
      const workEnter = still || !workRect ? 1 : THREE.MathUtils.clamp((innerHeight * 0.96 - workRect.top) / Math.max(220, innerHeight * 0.68), 0, 1);
      key.position.set(-3 + Math.sin(time * 0.35) * 1.1, 4, 5);
      key.intensity = 2.8;
      fill.intensity = 1.35;
      const nearest = Math.round(cameraX / 5);
      for (const index of new Set([nearest - 1, nearest, nearest + 1, opts.index])) {
        if (index >= 0 && index < exhibits.length) getModel(index);
      }
      cameraX += (opts.index * 5 - cameraX) * ease;
      for (const [index, holder] of models) {
        holder.visible = Math.abs(index * 5 - cameraX) < 8;
        if (holder.visible) {
          holder.rotation.set(
            pitch * 0.55 + scroll * 0.16,
            yaw * 0.95 + 0.13 + Math.sin(time * 0.42) * 0.24 + (1 - workEnter) * 0.55,
            Math.sin(time * 0.28) * 0.04
          );
        }
      }
      camera.position.set(
        cameraX + yaw * 0.20,
        pitch * 0.11 - (1 - workEnter) * 0.28,
        distance + (1 - workEnter) * 1.35 + Math.min(1.2, Math.abs(opts.index * 5 - cameraX) * 0.16)
      );
      camera.lookAt(cameraX, compact ? 0.14 : 0, 0);
    } else if (closing) {
      const contactRect = slot.closest("#contact")?.getBoundingClientRect();
      const contactP = still || !contactRect ? 1 : THREE.MathUtils.clamp((innerHeight * 0.96 - contactRect.top) / Math.max(220, innerHeight * 0.65), 0, 1);
      const target = still ? 0.06 : 0.48 - contactP * 0.42;
      const next = THREE.MathUtils.lerp(spread, target, ease);
      if (Math.abs(next - spread) > 0.0002) { spread = next; core.userData.spread(spread); }
      key.position.set(-2.5 + contactP * 2.2, 3.8 + Math.sin(time * 0.4) * 0.4, 5.2);
      key.intensity = 2.4 + contactP * 0.55;
      fill.intensity = 1.35;
      core.rotation.set(
        -0.42 + pitch + (1 - contactP) * 0.65 + Math.cos(time * 0.32) * 0.05,
        -0.36 + yaw + (1 - contactP) * 1.15 + Math.sin(time * 0.36) * 0.16,
        -0.28 - (1 - contactP) * 0.45
      );
      camera.position.set(0, 0, distance * (1 + spread * 0.22 + (1 - contactP) * 0.22));
      camera.lookAt(0, 0, 0);
    } else {
      const homeRect = slot.closest("#home")?.getBoundingClientRect();
      const heroExit = still || !homeRect ? 0 : THREE.MathUtils.clamp((-homeRect.top - Math.min(60, homeRect.height * 0.07)) / Math.max(200, homeRect.height * 0.78), 0, 1);
      const exitBreath = Math.sin(heroExit * Math.PI) * 0.36;
      const target = Math.min(1, Number(opts.exploded) + exitBreath);
      const next = THREE.MathUtils.lerp(spread, target, ease);
      if (Math.abs(next - spread) > 0.0002) { spread = next; core.userData.spread(spread); }
      key.position.set(-3 + heroExit * 6.4, 4 - heroExit * 2.2, 5);
      key.intensity = 2.7 + heroExit * 1.05;
      fill.intensity = 1.3 + heroExit * 0.55;
      core.rotation.set(
        -0.52 + pitch + scroll * 0.22 + heroExit * 1.05,
        -0.50 + yaw + Math.sin(time * 0.42) * 0.14 + heroExit * 2.35,
        0.32 + scroll * 0.18 - heroExit * 0.55
      );
      camera.position.set(heroExit * 0.42, -heroExit * 0.24, distance * (1 + spread * 0.26 - heroExit * 0.18));
      camera.lookAt(0, heroExit * 0.16, 0);
    }
    renderer.render(scene, camera);
    slot.classList.add("ready");
    resting = still;
    if (!still) wake();
  }
  function point(e) {
    if (!slot || state.current.still) return;
    const r = slot.getBoundingClientRect();
    if (dragStart !== null) dragX = THREE.MathUtils.clamp((e.clientX - dragStart) / 155, -1.8, 1.8);
    aimX = THREE.MathUtils.clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * 0.38;
    aimY = THREE.MathUtils.clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * 0.25;
    wake();
  }
  function down(e) { if (e.target === canvas) { dragStart = e.clientX - dragX * 155; canvas.setPointerCapture(e.pointerId); } }
  function up() { dragStart = null; }
  function onLost(e) { e.preventDefault(); lost = true; slot?.classList.remove("ready"); cancelAnimationFrame(frame); frame = 0; }
  function onRestored() { lost = false; width = 0; wake(); }
  function visibility() { last = 0; wake(); }
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", point, { passive: true });
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("exhibitionchange", wake);
  document.addEventListener("visibilitychange", visibility);
  return () => {
    lost = true; cancelAnimationFrame(frame); observer.disconnect(); sizes.disconnect();
    window.removeEventListener("pointermove", point); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    document.removeEventListener("visibilitychange", visibility); window.removeEventListener("exhibitionchange", wake);
    canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("webglcontextlost", onLost); canvas.removeEventListener("webglcontextrestored", onRestored);
    slot?.classList.remove("ready"); canvas.remove();
    const resources = new Set();
    scene.traverse(o => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry) resources.add(o.geometry);
      if (o.material) { resources.add(o.material); if (o.material.map) resources.add(o.material.map); }
    });
    resources.forEach(resource => resource.dispose());
    env.dispose(); renderer.dispose(); renderer.forceContextLoss();
  };
}

