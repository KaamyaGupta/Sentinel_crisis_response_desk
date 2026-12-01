import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bell,
  BookOpen,
  Building2,
  ClipboardList,
  CloudSun,
  FileText,
  HeartPulse,
  House,
  Info,
  Landmark,
  LifeBuoy,
  Map,
  MapPin,
  Package,
  Phone,
  Route,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label?: string;
  items: NavItem[];
};

export type PortalId = "citizen" | "response" | "command" | "recovery";
export type PortalAccent = "teal" | "navy" | "amber" | "sage";

export type PortalConfig = {
  id: PortalId;
  title: string;
  basePath: string;
  accent: PortalAccent;
  groups: NavGroup[];
  bottomNav?: NavItem[];
};

export const authRoutes = {
  login: "/login",
  register: "/register",
} as const;

export const workspaces = [
  { href: "/citizen/dashboard", label: "Citizen" },
  { href: "/response/dashboard", label: "Response" },
  { href: "/command/dashboard", label: "Command" },
  { href: "/recovery/dashboard", label: "Recovery" },
] as const;

export const publicNav: NavItem[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: Info },
  { href: "/how-it-works", label: "How it works", icon: Route },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/disasters", label: "Disasters", icon: CloudSun },
  { href: "/contact", label: "Contact", icon: Phone },
];

export const citizenNav: NavGroup[] = [
  {
    items: [
      { href: "/citizen/dashboard", label: "Home", icon: House },
      { href: "/citizen/sos", label: "SOS", icon: LifeBuoy },
      { href: "/citizen/requests", label: "My requests", icon: ClipboardList },
      { href: "/citizen/alerts", label: "Alerts", icon: Bell },
      { href: "/citizen/safe-places", label: "Safe places", icon: MapPin },
      { href: "/citizen/family-safety", label: "Family safety", icon: Users },
      { href: "/citizen/preparedness", label: "Preparedness", icon: BookOpen },
    ],
  },
];

export const responseNav: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/response/dashboard", label: "Dashboard", icon: House }],
  },
  {
    label: "Incidents and tasks",
    items: [
      { href: "/response/incidents", label: "Incidents", icon: ClipboardList },
      { href: "/response/tasks", label: "Tasks", icon: Route },
    ],
  },
  {
    label: "Field teams",
    items: [
      { href: "/response/map", label: "Map", icon: Map },
      { href: "/response/teams", label: "Teams", icon: Users },
    ],
  },
  {
    label: "Medical support",
    items: [{ href: "/response/medical", label: "Medical", icon: HeartPulse }],
  },
  {
    label: "Relief and resources",
    items: [{ href: "/response/resources", label: "Resources", icon: Package }],
  },
  {
    label: "Organisations",
    items: [{ href: "/response/organisations", label: "Organisations", icon: Building2 }],
  },
  {
    label: "Deliveries",
    items: [{ href: "/response/deliveries", label: "Deliveries", icon: Truck }],
  },
  {
    label: "Reports",
    items: [{ href: "/response/reports", label: "Reports", icon: FileText }],
  },
];

export const commandNav: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/command/dashboard", label: "Dashboard", icon: House }],
  },
  {
    label: "Operations",
    items: [
      { href: "/command/incidents", label: "Incidents", icon: ClipboardList },
      { href: "/command/map", label: "Map", icon: Map },
      { href: "/command/resources", label: "Resources", icon: Package },
    ],
  },
  {
    label: "Coordination",
    items: [
      { href: "/command/organisations", label: "Organisations", icon: Landmark },
      { href: "/command/reports", label: "Reports", icon: FileText },
      { href: "/command/activity", label: "Activity", icon: Activity },
    ],
  },
];

export const recoveryNav: NavGroup[] = [
  {
    items: [
      { href: "/recovery/dashboard", label: "Overview", icon: House },
      { href: "/recovery/damage-assessment", label: "Damage assessment", icon: ClipboardList },
      { href: "/recovery/restoration", label: "Restoration", icon: Wrench },
      { href: "/recovery/assistance", label: "Assistance", icon: LifeBuoy },
      { href: "/recovery/reports", label: "Reports", icon: FileText },
    ],
  },
];

export const citizenBottomNav: NavItem[] = [
  { href: "/citizen/dashboard", label: "Home", icon: House },
  { href: "/citizen/sos", label: "SOS", icon: LifeBuoy },
  { href: "/citizen/requests", label: "Requests", icon: ClipboardList },
  { href: "/citizen/alerts", label: "Alerts", icon: Bell },
  { href: "/citizen/safe-places", label: "Safe", icon: MapPin },
];

export const portalConfigs: Record<PortalId, PortalConfig> = {
  citizen: {
    id: "citizen",
    title: "Citizen Portal",
    basePath: "/citizen",
    accent: "teal",
    groups: citizenNav,
    bottomNav: citizenBottomNav,
  },
  response: {
    id: "response",
    title: "Unified Response",
    basePath: "/response",
    accent: "navy",
    groups: responseNav,
  },
  command: {
    id: "command",
    title: "Government Command",
    basePath: "/command",
    accent: "amber",
    groups: commandNav,
  },
  recovery: {
    id: "recovery",
    title: "Recovery Workspace",
    basePath: "/recovery",
    accent: "sage",
    groups: recoveryNav,
  },
};
