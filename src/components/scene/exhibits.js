import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const tau = 2 * Math.PI;
const metal = (color, roughness = 0.34, metalness = 0.75) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function box(parent, material, size, xyz, radius = 0.03) {
  return part(parent, new RoundedBoxGeometry(...size, 2, radius), material, ...xyz);
}
function rod(parent, a, b, radius, material) {
  const start = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  const direction = end.clone().sub(start);
  const mesh = part(parent, new THREE.CylinderGeometry(radius, radius, direction.length(), 9), material);
  mesh.position.copy(start.add(end).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

// A folded ribbon built from individually stamped aluminium fins. Both banks
// share a single die. Instance transforms carry the twist around the winding.
export function signalCore(compact) {
  const group = new THREE.Group();
  const die = new RoundedBoxGeometry(0.98, 0.074, 0.64, 3, 0.034);
  const count = compact ? 80 : 104;
  const silverCount = Math.floor(count * 0.23);
  const copper = new THREE.InstancedMesh(die, metal("#ec5724", 0.29, 0.69), count - silverCount);
  const silver = new THREE.InstancedMesh(die, metal("#c1c3c0", 0.24, 0.93), silverCount);
  const transform = new THREE.Object3D();
  const pivot = new THREE.Object3D();
  transform.add(pivot);
  group.add(copper, silver);
  function spread(amount) {
    for (let i = 0; i < count; i++) {
      const theta = i / count * tau;
      const radius = 1.1 + 0.14 * Math.cos(2 * theta) + amount * 0.30;
      transform.position.set(radius * Math.cos(theta), radius * Math.sin(theta), 0.30 * Math.sin(2 * theta + 0.55));
      transform.rotation.set(0, 0, theta);
      pivot.rotation.set(0.13 * Math.sin(theta), theta + 0.45 + amount * 0.55, 0);
      pivot.scale.set(1.12 + 0.10 * Math.sin(2 * theta), 104 / count, 1);
      transform.updateMatrixWorld(true);
      if (i < silverCount) silver.setMatrixAt(i, pivot.matrixWorld);
      else copper.setMatrixAt(i - silverCount, pivot.matrixWorld);
    }
    copper.instanceMatrix.needsUpdate = silver.instanceMatrix.needsUpdate = true;
  }
  spread(0);
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 64 }, (_, i) => {
    const a = tau * i / 64, r = 1.1 + 0.14 * Math.cos(2 * a);
    return new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), 0.3 * Math.sin(2 * a + 0.55));
  }), true);
  part(group, new THREE.TubeGeometry(curve, 96, 0.085, 10, true), metal("#302e2a"));
  group.userData.spread = spread;
  return group;
}

function phone() {
  const group = new THREE.Group();
  const shell = metal("#c9c6be"), dark = metal("#242626", 0.38), lime = metal("#c3ef78", 0.42, 0.1);
  const device = new THREE.Group();
  group.add(device);
  device.position.x = -0.35;
  device.rotation.set(-0.05, -0.24, -0.15);
  box(device, shell, [1.30, 2.56, 0.15], [0, 0, 0], 0.13);
  box(device, dark, [1.25, 2.49, 0.07], [0, 0, 0.08], 0.12);
  const screen = new THREE.TextureLoader().load("/studies/voxrelay-app.webp", () => {
    window.dispatchEvent(new Event("exhibitionchange"));
  });
  screen.colorSpace = THREE.SRGBColorSpace;
  part(device, new THREE.PlaneGeometry(1.04, 2.31), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }), 0, 0, 0.119);
  const board = new THREE.Group(); group.add(board); board.position.set(1.03, -0.43, 0.25); board.rotation.set(0.23, -0.32, 0.19);
  box(board, metal("#284c44", 0.65, 0.15), [0.76, 1.08, 0.065], [0, 0, 0]);
  box(board, shell, [0.46, 0.46, 0.08], [0, 0.14, 0.07]);
  for (let side of [-1, 1]) for (let i = 0; i < 8; i++)
    box(board, shell, [0.12, 0.045, 0.08], [side * 0.35, -0.36 + i * 0.105, 0.05], 0.008);
  box(board, lime, [0.15, 0.065, 0.04], [0.1, -0.27, 0.06]);
  for (let i = 0; i < 3; i++) {
    const arc = part(group, new THREE.TorusGeometry(0.21 + i * 0.17, 0.015, 8, 32, 1.65), lime, 0.53, 0.34, 0);
    arc.rotation.z = -0.64;
  }
  return group;
}

function network() {
  const group = new THREE.Group(), beam = metal("#8fa7a5"), point = metal("#d8fda5");
  const nodes = [[0,0,0],[-1.22,0.52,0.18],[-0.77,-0.85,0.44],[0.38,1.02,-0.33],[1.32,0.43,0.26],[0.78,-0.77,-0.25]];
  nodes.forEach((p, i) => {
    part(group, new THREE.IcosahedronGeometry(i ? 0.17 : 0.33, 1), point, ...p);
    if (i) {
      rod(group, nodes[0], p, 0.035, beam);
      rod(group, p, nodes[1 + i % 5], 0.012, beam);
      for (let j = 0; j < 3; j++) {
        const a = i + j * tau / 3;
        const end = [p[0] + 0.29 * Math.cos(a), p[1] + 0.29 * Math.sin(a), p[2] + 0.21];
        rod(group, p, end, 0.014, beam);
        part(group, new THREE.IcosahedronGeometry(0.062, 1), point, ...end);
      }
    }
  });
  return group;
}

function layers() {
  const group = new THREE.Group();
  const ink = metal("#272128"), coral = metal("#ff815a"), paper = metal("#ffe4b6", 0.55, 0.22);
  for (let i = 0; i < 3; i++) {
    const layer = new THREE.Group(); group.add(layer);
    layer.position.set((i - 1) * 0.34, (i - 1) * 0.48, (2 - i) * 0.41);
    box(layer, [paper, coral, ink][i], [2, 1.18, 0.085], [0, 0, 0], 0.06);
    const detail = i === 2 ? paper : ink;
    for (let j = 0; j < 3; j++)
      box(layer, detail, [1.24 - j * 0.26, j ? 0.038 : 0.11, 0.012], [-0.21 - j * 0.13, 0.28 - j * 0.22, 0.052], 0.01);
  }
  group.rotation.set(0.16, -0.3, -0.10);
  return group;
}

function district() {
  const group = new THREE.Group(), stone = metal("#e4d6b5", 0.58, 0.21), base = metal("#56665d"), marker = metal("#ff673c");
  box(group, base, [2.84, 0.14, 2.3], [0, -0.48, 0], 0.07);
  for (let i = 0; i < 15; i++) {
    const h = 0.28 + ((i * 17) % 11) / 12;
    const x = (i % 5 - 2) * 0.52, z = (Math.floor(i / 5) - 1) * 0.71;
    box(group, stone, [0.33, h, 0.44], [x, h / 2 - 0.40, z]);
  }
  for (const [x, z] of [[-0.77, 0.38], [0.25, -0.35], [0.79, 0.35]]) {
    rod(group, [x, -0.4, z], [x, 0.57, z], 0.025, marker);
    part(group, new THREE.SphereGeometry(0.09, 12, 10), marker, x, 0.57, z);
  }
  group.rotation.set(0.42, -0.6, 0.06);
  return group;
}

function samplingStation() {
  const group = new THREE.Group(), steel = metal("#aea89b"), oxide = metal("#ba613f"), black = metal("#414547");
  box(group, black, [2.5, 0.14, 1.6], [0, -0.9, 0]);
  for (const [i, height] of [1.45, 1.95, 1.18].entries()) {
    const x = (i - 1) * 0.74;
    part(group, new THREE.CylinderGeometry(0.20, 0.28, height, 28), steel, x, -0.82 + height / 2, 0);
    for (const level of [0.45, 0.80]) {
      part(group, new THREE.CylinderGeometry(0.25, 0.26, 0.12, 28), oxide, x, -0.82 + height * level, 0);
    }
    for (let j = 0; j < 2; j++) {
      const ring = part(group, new THREE.TorusGeometry(0.22 + j * 0.15, 0.012, 6, 32), oxide, x, height - 0.66 + j * 0.15, 0);
      ring.rotation.x = Math.PI / 2;
    }
  }
  group.rotation.set(0.18, -0.3, 0);
  return group;
}

// Archive models plot the stages in the project's documented pipeline.
function pipeline(project, index) {
  const group = new THREE.Group(), alloy = metal("#b9c2ba"), accent = metal(["#f27e4f", "#b5d4ae", "#8ac1cb"][index % 3]);
  const steps = project.architecture.split("→");
  steps.forEach((_, i) => {
    const a = i / steps.length * tau + index * 0.37;
    const pos = [Math.cos(a) * 1.12, Math.sin(a) * 0.8, Math.sin(a * 2) * 0.38];
    rod(group, [0,0,0], pos, 0.045, alloy);
    box(group, i === 0 ? accent : alloy, [0.52, 0.4, 0.29], pos, 0.055).rotation.z = a * 0.15;
  });
  part(group, new THREE.IcosahedronGeometry(0.35, 1), accent);
  return group;
}

export function projectModel(project, index) {
  const models = { voxrelay: phone, signalweave: network, prashikshan: layers, cityclean: district, pollution: samplingStation };
  return models[project.id]?.() ?? pipeline(project, index);
}

