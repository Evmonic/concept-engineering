import type { LucideIcon } from "lucide-react";
import { CircuitBoard, HeartPulse, Zap } from "lucide-react";

export type Equipment = {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
};

export const equipment: Equipment[] = [
  {
    slug: "medical-devices",
    title: "Medical Devices",
    summary:
      "Clinical and diagnostic equipment used by hospitals, clinics and device companies.",
    icon: HeartPulse,
  },
  {
    slug: "electronic-boards",
    title: "Electronic Boards",
    summary:
      "PCBs and control boards diagnosed and repaired down to component level.",
    icon: CircuitBoard,
  },
  {
    slug: "general-electronics",
    title: "General Electronics",
    summary:
      "Mobile phones, home electronics and business equipment that need a reliable expert fix.",
    icon: Zap,
  },
];
