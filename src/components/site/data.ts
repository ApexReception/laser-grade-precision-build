import {
  Droplets,
  Shovel,
  Ruler,
  Wrench,
  Gauge,
  ClipboardCheck,
  Sprout,
} from "lucide-react";

export const PHONE = "(585) 402-2263";
export const PHONE_HREF = "tel:+15854022263";
export const EMAIL = "LaserGradeCo@gmail.com";
export const ADDRESS = "12007 West County House Rd, Albion, NY 14411";

export const SERVICES = [
  {
    id: "water-line",
    title: "New Water Line Installation",
    icon: Droplets,
    flagship: true,
    description:
      "Our specialty. Full residential and commercial water service installs — trenching, tapping, pressure testing and a clean, restored yard when we leave.",
  },
  {
    id: "excavation",
    title: "Excavation",
    icon: Shovel,
    description: "Footings, trenching, drainage and digs of every size, cut to spec.",
  },
  {
    id: "grading",
    title: "Grading & Sitework",
    icon: Ruler,
    description: "Laser-guided grading, pads, driveways and site prep with dead-flat accuracy.",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    icon: Wrench,
    description: "Underground service lines, repairs and tie-ins handled in house.",
  },
  {
    id: "meters",
    title: "Water Meters",
    icon: Gauge,
    description: "Meter pits, setters and replacements installed to municipal code.",
  },
  {
    id: "inspections",
    title: "Inspections",
    icon: ClipboardCheck,
    description: "Line inspections and documentation so your job passes the first time.",
  },
  {
    id: "restorations",
    title: "Restorations",
    icon: Sprout,
    description: "Backfill, topsoil, seed and straw — the site looks better than we found it.",
  },
] as const;

export const TOWNS = [
  "Albion",
  "Medina",
  "Holley",
  "Brockport",
  "Lyndonville",
  "Kendall",
  "Batavia",
  "Spencerport",
  "Hilton",
  "Rochester",
  "Gates",
  "Greece",
];