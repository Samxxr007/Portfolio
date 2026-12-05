import { projects } from "./projects";

const featured = ["voxrelay", "signalweave", "prashikshan", "cityclean", "pollution"];
export const exhibits = [
  ...featured.map(id => projects.find(project => project.id === id)),
  ...projects.filter(project => !featured.includes(project.id)),
];

export const studies = {
  voxrelay: ["Voice transceiver", "Android / embedded systems", "Voice to hardware"],
  signalweave: ["Review network", "Data / analytics", "Feedback into patterns"],
  prashikshan: ["Application layers", "Web / education", "Students meet industry"],
  pollution: ["Sampling station", "Environmental monitoring", "Gas trends and alerts"],
  cityclean: ["Sensor district", "IoT / urban systems", "The connected bin"],
};

export const appliedSkills = [
  ["voxrelay", "A native Android control surface for a Bluetooth-connected relay."],
  ["skybrisk", "A role-based ERP backed by Express and MongoDB."],
  ["roadguard", "OpenCV and YOLO detect road damage in camera feeds."],
  ["autoship", "GitHub Actions tests and packages services with Docker."],
  ["signalweave", "TypeScript at the interface, Python in the analytics engine."],
  ["fishconnect", "Recharts makes forecast data readable on a mobile screen."],
];
export const twoDigits = value => String(value).padStart(2, "0");

