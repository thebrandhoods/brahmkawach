import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export function LotusMark({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={className}
      {...props}
    >
      <path
        d="M14 39.5c3.2-1.1 6.3-1.1 9.2.1l.8.4.8-.4c2.9-1.2 6-1.2 9.2-.1-1.6 3.5-5.2 5.5-10 5.5s-8.4-2-10-5.5Z"
        opacity=".7"
      />
      <path
        d="M4.5 24.5c4.4-.5 8.3.9 11.5 3.7 2.9 2.5 4.6 5.7 5 10.3-4.9.6-9.2-.9-12.5-4.1-2.5-2.4-3.9-5.8-4-9.9Z"
        opacity=".78"
      />
      <path
        d="M43.5 24.5c-.1 4.1-1.5 7.5-4 9.9-3.3 3.2-7.6 4.7-12.5 4.1.4-4.6 2.1-7.8 5-10.3 3.2-2.8 7.1-4.2 11.5-3.7Z"
        opacity=".78"
      />
      <path
        d="M12 12c4.8 3 8.2 6.8 9.8 11.5 1.3 3.8 1.4 7.1.7 9.5-5.2-1.5-8.8-4.6-10.6-9-1.4-3.4-1.4-7.5.1-12Z"
        opacity=".9"
      />
      <path
        d="M36 12c1.5 4.5 1.5 8.6.1 12-1.8 4.4-5.4 7.5-10.6 9-.7-2.4-.6-5.7.7-9.5 1.6-4.7 5-8.5 9.8-11.5Z"
        opacity=".9"
      />
      <path d="M24 5c3.6 5.2 5.4 10.1 5.4 14.7 0 5.4-1.8 10.2-5.4 14.3-3.6-4.1-5.4-8.9-5.4-14.3C18.6 15.1 20.4 10.2 24 5Z" />
    </svg>
  );
}

export function Search(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" />
    </svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function User(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c.4-3.6 3.3-5.8 7-5.8s6.6 2.2 7 5.8" />
    </svg>
  );
}

export function Bag(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5.6 8h12.8l1 12.5H4.6L5.6 8Z" />
      <path d="M9 8V6.4a3 3 0 0 1 6 0V8" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 17.5 17.5 6.5" />
      <path d="M8.5 6.5h9v9" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 19.5v-15" />
      <path d="m6 10.5 6-6 6 6" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19.5 12h-15" />
      <path d="m10.5 6-6 6 6 6" />
    </svg>
  );
}

export function Calendar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
      <path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" />
    </svg>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.2 19 6v5.2c0 4.6-2.9 7.9-7 9.6-4.1-1.7-7-5-7-9.6V6l7-2.8Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.2" />
    </svg>
  );
}

export function Gift(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 8.5h17V12h-17zM5 12h14v8.5H5zM12 8.5v12" />
      <path d="M12 8.5C10.8 5.7 9.6 4.4 8 4.4a2.3 2.3 0 0 0 0 4.6h4M12 8.5c1.2-2.8 2.4-4.1 4-4.1a2.3 2.3 0 0 1 0 4.6h-4" />
    </svg>
  );
}

export function GemIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 3.5h10l4 6.2L12 21 3 9.7l4-6.2Z" />
      <path d="M3 9.7h18M7 3.5l2.5 6.2L12 21l2.5-11.3L17 3.5" />
    </svg>
  );
}

export function Users(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8.4" r="3.2" />
      <path d="M2.8 19.6c.3-3.2 2.9-5.2 6.2-5.2s5.9 2 6.2 5.2" />
      <path d="M15.6 5.6a3 3 0 0 1 0 5.8M17.2 14.8c2.3.4 3.8 2.1 4 4.8" />
    </svg>
  );
}

export function Play(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M8.5 6.2c0-.9 1-1.5 1.8-1L18 11a1.2 1.2 0 0 1 0 2l-7.7 5.8c-.8.5-1.8-.1-1.8-1V6.2Z" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m14.5 5-7 7 7 7" />
    </svg>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m9.5 5 7 7-7 7" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Sun(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  );
}

export function TarotCards(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="7.2" y="3.6" width="9.6" height="14" rx="1.6" transform="rotate(9 12 10.6)" />
      <rect x="7.2" y="6.4" width="9.6" height="14" rx="1.6" transform="rotate(-9 12 13.4)" />
      <path d="M12 10.2v.01M12 14.4c.9-1 1.4-1.6 1.4-2.3a1.4 1.4 0 1 0-2.8 0c0 .7.5 1.3 1.4 2.3Z" />
    </svg>
  );
}

export function Compass(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Hash(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.5 3.5 7.5 20.5M16.5 3.5l-2 17M4 8.5h16M3 15.5h16" />
    </svg>
  );
}

export function Smartphone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.6" />
      <path d="M10.5 5.6h3M11 18.3h2" />
    </svg>
  );
}

export function Heart(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20.2S3.8 15.4 3.8 9.9a4.4 4.4 0 0 1 8.2-2.3A4.4 4.4 0 0 1 20.2 10c0 5.4-8.2 10.2-8.2 10.2Z" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7.2 3.8h2.3l1.4 3.6-1.9 1.4a12.4 12.4 0 0 0 5.2 5.2l1.4-1.9 3.6 1.4v2.3a2.4 2.4 0 0 1-2.6 2.4C10 17.6 6.4 14 5 7.4a2.4 2.4 0 0 1 2.2-3.6Z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="m3.8 7 8.2 6 8.2-6" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5c.6 4.4 3.6 7.4 8 8-4.4.6-7.4 3.6-8 8-.6-4.4-3.6-7.4-8-8 4.4-.6 7.4-3.6 8-8Z" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3a9 9 0 0 0-7.8 13.6L3 21l4.4-1.2A9 9 0 1 0 12 3Z" />
      <circle cx="9.3" cy="12" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M13.8 8h3.2l1.2 3.2H17V21h-3.8V11.2H11V8h2.8Z" />
    </svg>
  );
}

export function YouTube(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="8" width="17" height="12" rx="4" />
      <path d="m10.6 11.6 4.4-2.5v5l-4.4-2.5Z" />
    </svg>
  );
}

export function InstagramBrand(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 6.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 2a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.45-2.55a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"
      />
    </svg>
  );
}

export function FacebookBrand(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  );
}

export function YouTubeBrand(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      {...props}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

export const serviceIcons = {
  astrology: Sun,
  tarot: TarotCards,
  vastu: Compass,
  numerology: Hash,
  mobile: Smartphone,
  relationship: Heart,
} as const;
