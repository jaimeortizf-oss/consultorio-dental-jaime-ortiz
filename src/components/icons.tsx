import type { SVGProps } from "react";
import type { ServiceIcon } from "@/data/services";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function ToothIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c-2.2 0-3.3 1.1-4.5 1.1C5.8 4.1 4 5.6 4 8.3c0 2 .6 3 .9 5.1.3 2.1.7 6.6 2.4 6.6 1.5 0 1.4-3.7 2.2-5 .5-.8 1-1.1 1.5-1.1s1 .3 1.5 1.1c.8 1.3.7 5 2.2 5 1.7 0 2.1-4.5 2.4-6.6.3-2.1.9-3.1.9-5.1 0-2.7-1.8-4.2-3.5-4.2C15.3 4.1 14.2 3 12 3Z" />
    </svg>
  );
}

export function SparkleToothIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11 3.6c-1.9 0-2.9 1-4 1-1.5 0-3 1.3-3 3.6 0 1.8.5 2.7.8 4.5.3 1.9.6 5.8 2.1 5.8 1.3 0 1.2-3.3 1.9-4.4.4-.7.9-1 1.3-1" />
      <path d="M18.5 5.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
      <path d="M17 12.5l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" />
    </svg>
  );
}

export function ResinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}

export function BracesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8c1.5 1 2.5 1 4 0M9 8.5c1.5 1 2.5 1 4 0M14 8c1.5 1 2.5 1 4 0" />
      <path d="M5 8v3.5M9.5 8.5V12M14.5 8v3.5M19 8v3.5" />
      <path d="M5 11.5c0 3 1.5 5.5 3.5 5.5M19 11.5c0 3-1.5 5.5-3.5 5.5" />
    </svg>
  );
}

export function DentureIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 9c0-2.8 3.3-4.5 7.5-4.5S19.5 6.2 19.5 9c0 2.3-.8 3-1.3 4.5-.4 1.2-.4 3-1.7 3-1 0-1-1.5-1.5-2.3-.4-.7-.9-1-1-1s-.6.3-1 1c-.5.8-.5 2.3-1.5 2.3s-1.3-1.8-1.7-3C9.3 12 8.5 11.3 8.5 9" />
    </svg>
  );
}

export function WhiteningIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5L8.5 7.5l2.5-1z" />
      <path d="M17.5 13l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
      <path d="M6 14c0 3 1.5 5.5 3.5 5.5s2-2 2.5-3.2c.3-.7.7-1 1-1" />
      <path d="M6 14c0-2 1.3-3.2 3-3.2" />
    </svg>
  );
}

export function ClipboardIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5.5" y="4.5" width="13" height="16" rx="2" />
      <path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5" />
      <path d="M8.5 11.5l2 2 4-4.5" />
      <path d="M8.5 16h7" />
    </svg>
  );
}

const serviceIconMap: Record<ServiceIcon, (props: IconProps) => React.JSX.Element> = {
  "sparkle-tooth": SparkleToothIcon,
  resin: ResinIcon,
  braces: BracesIcon,
  denture: DentureIcon,
  whitening: WhiteningIcon,
  clipboard: ClipboardIcon,
};

export function ServiceIconGlyph({ icon, ...props }: { icon: ServiceIcon } & IconProps) {
  const Icon = serviceIconMap[icon];
  return <Icon {...props} />;
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.3-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.98s.73-2.11 1-2.4c.24-.27.53-.34.7-.34.18 0 .35 0 .5.01.16.01.38-.06.6.46.24.58.81 2 .88 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.13.07.72-.17 1.4Z" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 6 6.6.7-4.9 4.5 1.3 6.5L12 16.9l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.7z" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.5 7-11.5a7 7 0 1 0-14 0C5 14.5 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2L21 15v3a2 2 0 0 1-2 2C10.5 20 4 13.5 4 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v5.5c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6z" />
      <path d="M9 12l2 2 4-4.5" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5.5h16v10H9l-4 3.5v-3.5H4z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  );
}

export { ToothIcon as LogoIcon };
