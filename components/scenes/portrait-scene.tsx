const stars = [
  [66, 92, 1.2, 0.5],
  [324, 76, 1, 0.4],
  [52, 300, 0.9, 0.3],
  [344, 286, 1.2, 0.35],
  [110, 58, 0.8, 0.3],
  [286, 52, 1.4, 0.45],
  [36, 190, 0.7, 0.26],
  [362, 200, 0.8, 0.3],
] as const;

export function PortraitScene() {
  return (
    <div className="absolute inset-0">
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id="portrait-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0a2118" />
            <stop offset="55%" stopColor="#1c2a1d" />
            <stop offset="100%" stopColor="#3a291d" />
          </linearGradient>
          <radialGradient id="portrait-glow" cx="50%" cy="34%" r="55%">
            <stop offset="0%" stopColor="#e0c795" stopOpacity="0.3" />
            <stop offset="58%" stopColor="#c9a970" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#c9a970" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="portrait-bust" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8f2e6" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#e0c795" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#e0c795" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="portrait-vignette" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06170e" stopOpacity="0.06" />
            <stop offset="62%" stopColor="#06170e" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#06170e" stopOpacity="0.82" />
          </linearGradient>
          <pattern id="portrait-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0H0v36" fill="none" stroke="#f8f2e6" strokeOpacity="0.07" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="400" height="500" fill="url(#portrait-bg)" />
        <rect width="400" height="500" fill="url(#portrait-grid)" />
        <circle cx="200" cy="230" r="190" fill="url(#portrait-glow)" />

        <circle cx="200" cy="230" r="158" fill="none" stroke="#e0c795" strokeOpacity="0.18" />
        <circle
          cx="200"
          cy="230"
          r="136"
          fill="none"
          stroke="#f8f2e6"
          strokeOpacity="0.12"
          strokeDasharray="2 9"
        />
        <circle cx="200" cy="230" r="102" fill="none" stroke="#e0c795" strokeOpacity="0.14" />

        {stars.map(([x, y, r, o], index) => (
          <circle key={index} cx={x} cy={y} r={r} fill="#f8f2e6" fillOpacity={o} />
        ))}

        <g>
          <path
            d="M76 500c8-84 54-124 124-124s116 40 124 124Z"
            fill="url(#portrait-bust)"
            stroke="#e0c795"
            strokeOpacity="0.4"
          />
          <path
            d="M176 352v-48h48v48c0 18 12 30 30 40-34 14-74 14-108 0 18-10 30-22 30-40Z"
            fill="url(#portrait-bust)"
            stroke="#e0c795"
            strokeOpacity="0.38"
          />
          <ellipse
            cx="200"
            cy="252"
            rx="64"
            ry="82"
            fill="url(#portrait-bust)"
            stroke="#e0c795"
            strokeOpacity="0.45"
          />
          <path
            d="M136 238c-8-62 22-108 64-108s72 46 64 108c-10-24-22-38-38-46-20 24-50 32-90 46Z"
            fill="#f8f2e6"
            fillOpacity="0.08"
            stroke="#e0c795"
            strokeOpacity="0.28"
          />
          <path
            d="M232 216c16 4 26 16 28 32M148 216c-16 4-26 16-28 32"
            fill="none"
            stroke="#f8f2e6"
            strokeOpacity="0.16"
          />
          <path d="M200 316v36" stroke="#e0c795" strokeOpacity="0.3" />
          <path d="M170 392c20 10 40 10 60 0" fill="none" stroke="#e0c795" strokeOpacity="0.26" />
        </g>

        <circle cx="200" cy="252" r="92" fill="none" stroke="#e0c795" strokeOpacity="0.16" strokeDasharray="1 8" />

        <text
          x="200"
          y="92"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="26"
          letterSpacing="10"
          fill="#e0c795"
          fillOpacity="0.62"
        >
          CG
        </text>
        <path d="M164 108h72" stroke="#e0c795" strokeOpacity="0.3" />

        <text
          x="372"
          y="250"
          textAnchor="middle"
          transform="rotate(90 372 250)"
          fontFamily="Manrope, sans-serif"
          fontSize="7.5"
          letterSpacing="3.4"
          fill="#f8f2e6"
          fillOpacity="0.4"
        >
          CHANDAN GIRDHAR
        </text>
        <text
          x="28"
          y="250"
          textAnchor="middle"
          transform="rotate(-90 28 250)"
          fontFamily="Manrope, sans-serif"
          fontSize="7"
          letterSpacing="3"
          fill="#e0c795"
          fillOpacity="0.45"
        >
          SATVA VASTU STUDIO
        </text>

        <rect width="400" height="500" fill="url(#portrait-vignette)" />
      </svg>

      <div className="noise pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-3 border border-cream-50/10" />
      <span className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-gold-300/50" />
      <span className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-gold-300/50" />
      <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-gold-300/50" />
      <span className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-gold-300/50" />
    </div>
  );
}
