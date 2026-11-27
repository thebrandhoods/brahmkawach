import { useId } from "react";
import type { Crystal } from "@/lib/content";

const palettes: Record<
  Crystal["tone"],
  { light: string; mid: string; deep: string; flash?: string }
> = {
  amethyst: { light: "#e3cdf7", mid: "#a274cf", deep: "#4a2268" },
  rose: { light: "#ffe1e8", mid: "#eba9bd", deep: "#9c536b" },
  tiger: { light: "#ffe0a6", mid: "#c98f3d", deep: "#5a3610" },
  citrine: { light: "#fff3c4", mid: "#f2c65f", deep: "#a8761a" },
  labradorite: {
    light: "#d8eef7",
    mid: "#7fa8be",
    deep: "#26404f",
    flash: "#7fd4c8",
  },
};

export function CrystalStone({
  tone,
  className,
}: {
  tone: Crystal["tone"];
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const p = palettes[tone];

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="34%" cy="26%" r="86%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="46%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".55" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {p.flash ? (
          <linearGradient id={`${id}-flash`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={p.flash} stopOpacity="0" />
            <stop offset="50%" stopColor={p.flash} stopOpacity=".85" />
            <stop offset="100%" stopColor={p.flash} stopOpacity="0" />
          </linearGradient>
        ) : null}
      </defs>

      <ellipse cx="32" cy="55" rx="17" ry="4.2" fill={p.deep} opacity=".22" />
      <path
        d="M32 6c9.8 0 19 9.6 19 23.6C51 44 43 56 32 56S13 44 13 29.6C13 15.6 22.2 6 32 6Z"
        fill={`url(#${id}-body)`}
      />
      <path
        d="M32 6c9.8 0 19 9.6 19 23.6C51 44 43 56 32 56S13 44 13 29.6C13 15.6 22.2 6 32 6Z"
        fill={`url(#${id}-shine)`}
      />
      {p.flash ? (
        <path
          d="M18 36c7-8 15-11 29-13-5 10-12 18-24 22Z"
          fill={`url(#${id}-flash)`}
          opacity=".55"
        />
      ) : null}
      <path
        d="M32 6c-4.6 6.4-6.9 14.3-6.9 23.6 0 10.1 2.3 19 6.9 26.4"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".22"
        strokeWidth="1"
      />
      <path
        d="M32 6c4.6 6.4 6.9 14.3 6.9 23.6 0 10.1-2.3 19-6.9 26.4"
        fill="none"
        stroke="#000000"
        strokeOpacity=".12"
        strokeWidth="1"
      />
      <ellipse
        cx="25"
        cy="21"
        rx="5.4"
        ry="8"
        fill="#ffffff"
        opacity=".22"
        transform="rotate(-18 25 21)"
      />
      <ellipse
        cx="32"
        cy="6.5"
        rx="4.6"
        ry="1.3"
        fill="#ffffff"
        opacity=".35"
      />
    </svg>
  );
}
