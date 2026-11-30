import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  ScanSearch,
  Wrench,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "diagnostics",
    title: "Diagnostics",
    summary:
      "AI-assisted fault finding and root-cause analysis, so you know what's wrong sooner.",
    icon: ScanSearch,
  },
  {
    slug: "repair",
    title: "Repair",
    summary:
      "Board-level and component-level repair to get equipment working again.",
    icon: Wrench,
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    summary:
      "Preventive and corrective maintenance that cuts breakdowns and extends equipment life.",
    icon: CalendarCheck,
  },
  {
    slug: "consulting",
    title: "Consulting",
    summary:
      "Expert guidance on medical device and electronics problems and equipment decisions.",
    icon: MessagesSquare,
  },
  {
    slug: "training",
    title: "Training",
    summary:
      "Hands-on and remote training for technicians and staff on care and troubleshooting.",
    icon: GraduationCap,
  },
  {
    slug: "technical-advisory",
    title: "Technical Advisory",
    summary:
      "One-off or ongoing advice on equipment lifecycle and smarter repair workflows.",
    icon: Lightbulb,
  },
];
