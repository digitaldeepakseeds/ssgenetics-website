import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  Globe,
  Mail,
  Scale,
  Shield,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps } from "react";

const ICON_MAP: Record<string, LucideIcon> = {
  award: Award,
  bookopen: BookOpen,
  briefcase: Briefcase,
  building2: Building2,
  checkcircle2: CheckCircle2,
  eye: Eye,
  globe: Globe,
  mail: Mail,
  scale: Scale,
  shield: Shield,
  target: Target,
  users: Users,
};

export function getLucideIcon(
  name?: string,
  fallback: LucideIcon = CheckCircle2
): LucideIcon {
  if (!name) return fallback;
  return ICON_MAP[name.trim().toLowerCase()] ?? fallback;
}

export function LinkedinIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function FacebookIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function InstagramIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function getSocialIcon(platform?: string) {
  switch (platform?.trim().toLowerCase()) {
    case "linkedin":
      return LinkedinIcon;
    case "facebook":
      return FacebookIcon;
    case "instagram":
      return InstagramIcon;
    case "email":
    case "mail":
      return Mail;
    default:
      return Globe;
  }
}
