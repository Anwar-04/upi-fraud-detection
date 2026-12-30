import {
  Activity,
  AlertTriangle,
  BarChart3,
  Briefcase,
  Cpu,
  FileWarning,
  Gauge,
  LayoutDashboard,
  ListChecks,
  MessageSquareWarning,
  Radio,
  Radar,
  Scale,
  ScrollText,
  Share2,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  hint?: "stream";
}

export interface NavSection {
  group: string;
  items: NavItem[];
}

export const NAV: NavSection[] = [
  {
    group: "Operations",
    items: [
      { label: "Command Center", href: "/", icon: LayoutDashboard },
      { label: "Live Feed", href: "/live", icon: Radio, hint: "stream" },
      { label: "Transactions", href: "/transactions", icon: ListChecks },
      { label: "Alerts", href: "/alerts", icon: AlertTriangle },
      { label: "Cases", href: "/cases", icon: Briefcase },
    ],
  },
  {
    group: "Intelligence",
    items: [
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "Network Graph", href: "/network", icon: Share2 },
      { label: "Threat Intel", href: "/threat", icon: Radar },
    ],
  },
  {
    group: "Simulator & Tools",
    items: [
      { label: "Customer App", href: "/customer", icon: Smartphone },
      { label: "Scam Checker", href: "/scam", icon: MessageSquareWarning },
      { label: "Report Fraud", href: "/reports", icon: FileWarning },
    ],
  },
  {
    group: "Engine & Governance",
    items: [
      { label: "Rules Engine", href: "/rules", icon: Scale },
      { label: "Model Health", href: "/models", icon: Cpu },
      { label: "Monitoring", href: "/monitor", icon: Gauge },
      { label: "System Health", href: "/health", icon: Activity },
      { label: "Team & RBAC", href: "/team", icon: Users },
      { label: "Audit Log", href: "/audit", icon: ScrollText },
    ],
  },
];
