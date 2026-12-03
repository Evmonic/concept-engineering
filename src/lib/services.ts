import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  ScanSearch,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  included: string[];
  audience: string;
  equipment: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "diagnostics",
    title: "Diagnostics",
    summary:
      "AI-assisted fault finding and root-cause analysis, so you know what's wrong sooner.",
    description:
      "AI-assisted fault detection and root-cause analysis. Automated workflows get you results faster, and an experienced engineer reviews every finding.",
    included: [
      "Structured intake of symptoms and history",
      "AI-assisted fault isolation",
      "Expert review of every finding",
      "Written summary of the cause of failure",
    ],
    audience:
      "Hospitals, clinics, device makers, electronics manufacturers, and anyone facing an unexplained failure.",
    equipment: ["medical-devices", "electronic-boards", "general-electronics"],
    icon: ScanSearch,
  },
  {
    slug: "repair",
    title: "Repair",
    summary:
      "Board-level and component-level repair to get equipment working again.",
    description:
      "Component-level and board-level repair, guided by diagnostic findings rather than guesswork.",
    included: [
      "Part-level fault repair",
      "Replacement and rework of failed components",
      "Testing after every repair",
      "Advice to prevent repeat failures",
    ],
    audience:
      "Facilities with equipment that is down or out of warranty, and businesses with hard-to-replace boards.",
    equipment: ["medical-devices", "electronic-boards", "general-electronics"],
    icon: Wrench,
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    summary:
      "Preventive and corrective maintenance that cuts breakdowns and extends equipment life.",
    description:
      "Preventive and corrective maintenance that reduces breakdowns and extends the working life of your equipment.",
    included: [
      "Maintenance scheduling",
      "Corrective work for recurring faults",
      "Condition and performance checks",
      "Simple records you can keep in-house",
    ],
    audience:
      "Clinics and hospitals that need reliable uptime without a full in-house engineering team.",
    equipment: ["medical-devices", "general-electronics"],
    icon: CalendarCheck,
  },
  {
    slug: "consulting",
    title: "Consulting",
    summary:
      "Expert guidance on medical device and electronics problems and equipment decisions.",
    description:
      "Expert guidance on device and electronics issues, equipment decisions, and problems that fall between vendors.",
    included: [
      "Independent assessment of the problem",
      "Equipment selection advice",
      "Second opinions on vendor findings",
      "Prioritized next steps",
    ],
    audience:
      "Healthcare facilities, device companies, and managers who want an independent view.",
    equipment: ["medical-devices", "electronic-boards"],
    icon: MessagesSquare,
  },
  {
    slug: "training",
    title: "Training",
    summary:
      "Hands-on and remote training for technicians and staff on care and troubleshooting.",
    description:
      "Hands-on and remote training on equipment care, troubleshooting, and diagnostics.",
    included: [
      "Troubleshooting sessions",
      "Diagnostic method and documentation",
      "Equipment care and safe handling",
      "Remote sessions for distributed teams",
    ],
    audience:
      "Biomedical and maintenance teams that want to handle more first-line work.",
    equipment: ["medical-devices", "general-electronics"],
    icon: GraduationCap,
  },
  {
    slug: "technical-advisory",
    title: "Technical advisory",
    summary:
      "One-off or ongoing advice on equipment lifecycle and smarter repair workflows.",
    description:
      "One-off or ongoing advice on technical strategy, equipment lifecycle, and automating repair and maintenance workflows.",
    included: [
      "Lifecycle and replacement planning",
      "Repair and maintenance workflow review",
      "Automation opportunities",
      "A named expert you can contact directly",
    ],
    audience: "Organizations that want a long-term engineering partner.",
    equipment: ["medical-devices", "electronic-boards", "general-electronics"],
    icon: Lightbulb,
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary:
      "Security assessments and advice for connected medical devices and healthcare systems.",
    description:
      "Connected medical devices and healthcare information systems need protecting as well as maintaining. Edward assesses the risks and recommends practical steps to keep your equipment and data secure.",
    included: [
      "Security risk assessments for connected devices",
      "Review of device and network configurations",
      "Practical, prioritized recommendations",
      "Advice on protecting healthcare information systems",
    ],
    audience:
      "Hospitals, clinics, and device companies with networked equipment or patient data to protect.",
    equipment: ["medical-devices"],
    icon: ShieldCheck,
  },
];
