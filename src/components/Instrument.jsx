import { useEffect, useRef } from "react";

const tau = Math.PI * 2;

// Each instrument is a bundle of continuous strands sampled in object space.
function strand(mode, u, v, t) {
  const a = u * tau, b = v * tau;
  const wave = Math.sin(a * 5 - t * 2);
  if (mode === 0) {
    const radius = 0.77 + 0.22 * Math.cos(b) + 0.09 * wave;
    return [radius * Math.cos(a), radius * Math.sin(a), 0.25 * Math.sin(b) + 0.28 * Math.sin(a * 3 + t)];
  }
  if (mode === 1) {
    const x = 1.65 * (u - 0.5), angle = a * 1.45 + b + 0.28 * Math.sin(t);
    return [x, 0.54 * Math.cos(angle), 0.54 * Math.sin(angle) + 0.14 * Math.cos(a + t)];
  }
  if (mode === 2) {
    const radius = (0.45 + 0.31 * Math.sin(v * Math.PI)) / Math.pow(Math.pow(Math.abs(Math.cos(a)), 6) + Math.pow(Math.abs(Math.sin(a)), 6), 1 / 6);
    const twist = 0.8 * v + 0.15 * Math.sin(t + b);
    return [radius * Math.cos(a + twist), (v - 0.5) * 1.38, radius * Math.sin(a + twist)];
  }
  const radius = 0.25 + 0.73 * v;
  const blade = Math.sin(12 * a - 3 * v + t);
  return [radius * Math.cos(a), radius * Math.sin(a), 0.23 * blade * v + 0.26 * (1 - v)];
}

export default function Instrument({ mode, motion, turn }) {
  const canvas = useRef(null);
  const input = useRef({ x: 0, y: 0 });
  const clock = useRef(0);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    let width, height, frame, visible = true, previous = 0;
    let x = 0, y = 0;
    const hue = [16, 171, 272, 204][mode];
    function draw() {
      const t = clock.current;
      ctx.clearRect(0, 0, width, height);
      const size = Math.min(width * 0.42, height * 0.43);
      const pitch = -0.63 + 0.17 * Math.sin(t * 0.47) + y * 0.35;
      const yaw = turn * 0.52 + 0.42 * Math.sin(t * 0.54) + x * 0.7;
      const roll = -0.38 + 0.10 * Math.sin(t * 0.64);
      const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cr = Math.cos(roll), sr = Math.sin(roll);
      const strands = width < 460 ? 38 : 56;
      const steps = width < 460 ? 72 : 96;
      const lines = [];
      for (let k = 0; k < strands; k++) {
        const path = new Path2D();
        let depth = 0;
        for (let j = 0; j <= steps; j++) {
          const [a,b,c] = strand(mode, j / steps, k / strands, t);
          const xx = a * cy + c * sy, zz = c * cy - a * sy;
          const yy = b * cp - zz * sp, z = b * sp + zz * cp;
          const scale = size * 3.6 / (3.6 - z);
          const px = width / 2 + (xx * cr - yy * sr) * scale;
          const py = height / 2 + (xx * sr + yy * cr) * scale;
          if (j === 0) path.moveTo(px, py); else path.lineTo(px, py);
          depth += z;
        }
        lines.push({ path, depth: depth / steps, k });
      }
      lines.sort((a,b) => a.depth - b.depth);
      for (const line of lines) {
        const glint = (1 + Math.cos(t * 1.2 - line.k / strands * tau)) / 2;
        ctx.strokeStyle = 'hsl(' + (hue + glint * 13) + ' 88% ' + (39 + glint * 28 + line.depth * 15) + '%)';
        ctx.lineWidth = 1 + glint * 0.8;
        ctx.stroke(line.path);
      }
    }
    function tick(now) {
      frame = 0;
      if (!motion || document.hidden || !visible) return;
      if (!previous || now - previous >= 30) {
        clock.current += previous ? Math.min((now - previous) / 1000, 0.08) : 0;
        previous = now;
        x += (input.current.x - x) * 0.12;
        y += (input.current.y - y) * 0.12;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !document.hidden && motion) frame = requestAnimationFrame(tick);
    }
    function resize() {
      width = node.clientWidth; height = node.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      node.width = Math.round(width * dpr); node.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
    }
    const sizeObserver = new ResizeObserver(resize);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    sizeObserver.observe(node); observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    resize(); sync();
    return () => { cancelAnimationFrame(frame); sizeObserver.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [mode, motion, turn]);
  return <canvas ref={canvas} aria-hidden="true" onPointerMove={event => {
    const rect = event.currentTarget.getBoundingClientRect();
    input.current = { x: 2 * (event.clientX - rect.left) / rect.width - 1, y: 2 * (event.clientY - rect.top) / rect.height - 1 };
  }} onPointerLeave={() => { input.current = { x: 0, y: 0 }; }} />;
}
