import type { ServiceIcon } from "@/lib/content";

export type SceneKind = ServiceIcon | "crystal" | "reel";

type Palette = {
  from: string;
  to: string;
  accent: string;
  line: string;
  glow: string;
  deep: string;
};

const palettes: Record<SceneKind, Palette> = {
  astrology: {
    from: "#081d14",
    to: "#123527",
    accent: "#e0c795",
    line: "#f8f2e6",
    glow: "#c9a970",
    deep: "#06170e",
  },
  tarot: {
    from: "#1d1526",
    to: "#38243a",
    accent: "#e7cfad",
    line: "#d9c1e2",
    glow: "#b98bc4",
    deep: "#120d18",
  },
  vastu: {
    from: "#081f18",
    to: "#143d2c",
    accent: "#e0c795",
    line: "#bfe3d2",
    glow: "#3f8f6c",
    deep: "#06170e",
  },
  numerology: {
    from: "#251b0f",
    to: "#3c2b17",
    accent: "#f0d9a7",
    line: "#e8d4ad",
    glow: "#c9a970",
    deep: "#160f08",
  },
  mobile: {
    from: "#081c23",
    to: "#12323b",
    accent: "#bfe3d2",
    line: "#8fd3b4",
    glow: "#3f8f6c",
    deep: "#061418",
  },
  relationship: {
    from: "#24131b",
    to: "#3c202b",
    accent: "#f0c9c0",
    line: "#e7b7ae",
    glow: "#c97f8f",
    deep: "#160a10",
  },
  crystal: {
    from: "#081f16",
    to: "#123a28",
    accent: "#e0c795",
    line: "#bfe3d2",
    glow: "#8fd3b4",
    deep: "#06170e",
  },
  reel: {
    from: "#081d14",
    to: "#123527",
    accent: "#e0c795",
    line: "#f8f2e6",
    glow: "#c9a970",
    deep: "#06170e",
  },
};

/** Keep trig output identical between Node and the browser. */
const r3 = (value: number) => Math.round(value * 1000) / 1000;

const stars = [
  [54, 62, 1.3, 0.55],
  [92, 132, 0.9, 0.35],
  [330, 74, 1.1, 0.45],
  [356, 148, 0.8, 0.3],
  [42, 314, 0.9, 0.35],
  [352, 322, 1.2, 0.4],
  [122, 38, 0.8, 0.3],
  [284, 42, 1.4, 0.5],
  [30, 208, 0.7, 0.28],
  [372, 236, 0.9, 0.32],
  [148, 356, 0.8, 0.26],
  [252, 366, 1.1, 0.3],
] as const;

function Ticks({ accent, radius = 118 }: { accent: string; radius?: number }) {
  return (
    <g>
      {Array.from({ length: 24 }).map((_, index) => {
        const angle = (index * Math.PI) / 12;
        const inner = radius - (index % 3 === 0 ? 12 : 6);
        return (
          <line
            key={index}
            x1={r3(200 + Math.cos(angle) * inner)}
            y1={r3(190 + Math.sin(angle) * inner)}
            x2={r3(200 + Math.cos(angle) * radius)}
            y2={r3(190 + Math.sin(angle) * radius)}
            stroke={accent}
            strokeOpacity={index % 3 === 0 ? 0.45 : 0.2}
            strokeWidth={index % 3 === 0 ? 1.2 : 0.7}
          />
        );
      })}
    </g>
  );
}

function Astrology({ p }: { p: Palette }) {
  return (
    <g>
      <Ticks accent={p.accent} />
      <circle cx="200" cy="190" r="118" fill="none" stroke={p.line} strokeOpacity="0.26" />
      <circle
        cx="200"
        cy="190"
        r="94"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.28"
        strokeDasharray="2 7"
      />
      <circle cx="200" cy="190" r="58" fill={p.accent} fillOpacity="0.04" stroke={p.accent} strokeOpacity="0.45" />
      <circle cx="200" cy="190" r="22" fill={p.accent} fillOpacity="0.14" stroke={p.accent} strokeOpacity="0.55" />
      <path d="M200 168v44M178 190h44" stroke={p.accent} strokeOpacity="0.45" />
      <path
        d="M200 162c-8 9-13 16-13 25a13 13 0 0 0 26 0c0-9-5-16-13-25Z"
        fill={p.accent}
        fillOpacity="0.18"
        stroke={p.accent}
        strokeOpacity="0.4"
      />
      <path
        d="M74 296c26-44 52-10 74-38s42-6 64-24 44 12 68-8"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.38"
        strokeDasharray="3 7"
      />
      {[
        [74, 296],
        [148, 258],
        [212, 234],
        [276, 234],
        [344, 226],
      ].map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={index % 2 === 0 ? 2.4 : 1.6}
          fill={p.accent}
          fillOpacity="0.65"
        />
      ))}
      <path
        d="M312 92a30 30 0 1 0 22 48 26 26 0 1 1-22-48Z"
        fill={p.accent}
        fillOpacity="0.12"
        stroke={p.accent}
        strokeOpacity="0.35"
      />
    </g>
  );
}

function Tarot({ p }: { p: Palette }) {
  return (
    <g transform="translate(200 192)">
      <g transform="rotate(-14)" fill={p.deep} stroke={p.line} strokeOpacity="0.28">
        <rect x="-116" y="-88" width="84" height="132" rx="2" />
        <path d="M-74 -54v64M-96 -22h44" stroke={p.accent} strokeOpacity="0.22" />
      </g>
      <g transform="rotate(14)" fill={p.deep} stroke={p.line} strokeOpacity="0.28">
        <rect x="32" y="-88" width="84" height="132" rx="2" />
        <path d="M74 -54v64M52 -22h44" stroke={p.accent} strokeOpacity="0.22" />
      </g>
      <rect
        x="-46"
        y="-104"
        width="92"
        height="148"
        rx="2"
        fill={p.from}
        stroke={p.accent}
        strokeOpacity="0.55"
      />
      <rect x="-38" y="-96" width="76" height="132" rx="1" fill="none" stroke={p.accent} strokeOpacity="0.22" />
      <circle cx="0" cy="-22" r="21" fill={p.accent} fillOpacity="0.08" stroke={p.accent} strokeOpacity="0.5" />
      <path d="M0 -50v14M0 0v14M-28 -22h14M14 -22h14" stroke={p.accent} strokeOpacity="0.45" />
      <path
        d="M0 -10c-4 5-7 8-7 12a7 7 0 0 0 14 0c0-4-3-7-7-12Z"
        fill={p.accent}
        fillOpacity="0.3"
        stroke={p.accent}
        strokeOpacity="0.45"
      />
      <path d="M-28 38h56M-20 48h40M-12 58h24" stroke={p.accent} strokeOpacity="0.28" />
      <circle cx="0" cy="-88" r="2" fill={p.accent} fillOpacity="0.6" />
      <circle cx="0" cy="34" r="1.6" fill={p.accent} fillOpacity="0.5" />
    </g>
  );
}

function Vastu({ p }: { p: Palette }) {
  return (
    <g transform="translate(200 190)">
      <circle r="112" fill="none" stroke={p.line} strokeOpacity="0.24" />
      <circle r="86" fill="none" stroke={p.accent} strokeOpacity="0.24" strokeDasharray="1 6" />
      <path d="M-112 0h224M0-112v224" stroke={p.line} strokeOpacity="0.22" />
      <path d="M0-86 62 0 0 86-62 0Z" fill="none" stroke={p.accent} strokeOpacity="0.5" />
      <path d="M0-86 14 0 0 86-14 0Z" fill={p.accent} fillOpacity="0.14" />
      <path d="M0-24 24 0 0 24-24 0Z" fill={p.accent} fillOpacity="0.42" />
      {Array.from({ length: 4 }).map((_, index) => {
        const angle = (index * Math.PI) / 2;
        return (
          <g key={index}>
            <rect
              x={r3(Math.cos(angle) * 104 - 4)}
              y={r3(Math.sin(angle) * 104 - 4)}
              width="8"
              height="8"
              fill={p.accent}
              fillOpacity="0.35"
            />
          </g>
        );
      })}
      <circle r="6" fill={p.accent} fillOpacity="0.6" />
      <circle r="112" fill="none" stroke={p.accent} strokeOpacity="0.1" strokeWidth="6" />
    </g>
  );
}

function Numerology({ p }: { p: Palette }) {
  return (
    <g transform="translate(200 190)">
      <circle r="114" fill="none" stroke={p.line} strokeOpacity="0.22" />
      <circle r="76" fill="none" stroke={p.accent} strokeOpacity="0.26" strokeDasharray="2 8" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={(col - 1) * 60}
            cy={(row - 1) * 60}
            r="3"
            fill={p.accent}
            fillOpacity="0.5"
          />
        )),
      )}
      <path
        d="M-60-60 0 0 60-60M-60 0h120M-60 60 0 0 60 60"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.22"
      />
      <text
        x="0"
        y="2"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="78"
        fill={p.accent}
        fillOpacity="0.2"
      >
        7
      </text>
      <text
        x="-94"
        y="-72"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="28"
        fill={p.accent}
        fillOpacity="0.32"
      >
        3
      </text>
      <text
        x="92"
        y="88"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="28"
        fill={p.accent}
        fillOpacity="0.32"
      >
        9
      </text>
      <path d="M-114 0h-12M114 0h12M0-114v-12M0 114v12" stroke={p.accent} strokeOpacity="0.35" />
    </g>
  );
}

function Mobile({ p, id }: { p: Palette; id: string }) {
  return (
    <g transform="translate(200 192)">
      <rect x="-64" y="-118" width="128" height="236" rx="16" fill={p.deep} stroke={p.line} strokeOpacity="0.3" />
      <rect x="-54" y="-102" width="108" height="204" rx="8" fill={`url(#${id}-screen)`} stroke={p.accent} strokeOpacity="0.35" />
      <circle cx="0" cy="-88" r="2" fill={p.accent} fillOpacity="0.7" />
      <text
        x="0"
        y="-18"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="62"
        fill={p.accent}
        fillOpacity="0.38"
      >
        9
      </text>
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={(col - 1) * 26}
            cy={36 + row * 22}
            r="2.4"
            fill={p.line}
            fillOpacity="0.4"
          />
        )),
      )}
      <path d="M-84-28c-12 20-12 44 0 64M84-28c12 20 12 44 0 64" fill="none" stroke={p.accent} strokeOpacity="0.35" />
      <path d="M-102-44c-17 30-17 66 0 96M102-44c17 30 17 66 0 96" fill="none" stroke={p.accent} strokeOpacity="0.16" />
      <circle cx="0" cy="96" r="3" fill={p.accent} fillOpacity="0.5" />
    </g>
  );
}

function Relationship({ p }: { p: Palette }) {
  return (
    <g transform="translate(200 192)">
      <circle cx="-42" cy="0" r="78" fill={p.accent} fillOpacity="0.045" stroke={p.accent} strokeOpacity="0.45" />
      <circle cx="42" cy="0" r="78" fill={p.line} fillOpacity="0.03" stroke={p.line} strokeOpacity="0.4" />
      <path d="M0-64v128M-72 0h144" stroke={p.accent} strokeOpacity="0.14" />
      <path
        d="M0-44c-10-14-32-8-32 10 0 19 32 40 32 40s32-21 32-40c0-18-22-24-32-10Z"
        fill={p.accent}
        fillOpacity="0.12"
        stroke={p.accent}
        strokeOpacity="0.55"
      />
      <circle r="5" fill={p.accent} fillOpacity="0.55" />
      <path d="M-118 68c18-10 28-2 40-12M118-68c-18 10-28 2-40 12" fill="none" stroke={p.accent} strokeOpacity="0.3" />
    </g>
  );
}

function Crystal({ p, id }: { p: Palette; id: string }) {
  return (
    <g transform="translate(200 202)">
      <ellipse cx="0" cy="108" rx="116" ry="16" fill={p.deep} fillOpacity="0.45" />
      <circle r="118" fill="none" stroke={p.accent} strokeOpacity="0.2" strokeDasharray="2 8" />
      <path d="M-92 88-64-54-26 16-38 108Z" fill={p.from} stroke={p.line} strokeOpacity="0.28" />
      <path d="M-92 88-64-54-26 16Z" fill={p.line} fillOpacity="0.08" />
      <path d="M64 100 44-34 90-72 112 76Z" fill={p.from} stroke={p.line} strokeOpacity="0.28" />
      <path d="M64 100 44-34 90-72Z" fill={p.line} fillOpacity="0.08" />
      <path
        d="M-14-146 38-46 22 108-18 118-46-24Z"
        fill={`url(#${id}-shard)`}
        stroke={p.accent}
        strokeOpacity="0.5"
      />
      <path d="M-14-146-18 118M-14-146 38-46M-46-24 22 108" fill="none" stroke={p.line} strokeOpacity="0.2" />
      <path d="M-14-146-46-24-18 118Z" fill={p.deep} fillOpacity="0.22" />
      <path d="M-8 118 22 28 48 114Z" fill={p.from} stroke={p.accent} strokeOpacity="0.35" />
      <path d="M-8 118 22 28 48 114Z" fill={p.line} fillOpacity="0.06" />
      <circle cx="72" cy="-94" r="3" fill={p.accent} fillOpacity="0.65" />
      <circle cx="-92" cy="-78" r="2" fill={p.accent} fillOpacity="0.45" />
      <circle cx="104" cy="28" r="1.6" fill={p.accent} fillOpacity="0.5" />
    </g>
  );
}

function Reel({ p }: { p: Palette }) {
  return (
    <g transform="translate(200 192)">
      <rect x="-84" y="-132" width="168" height="264" rx="4" fill={p.deep} stroke={p.line} strokeOpacity="0.24" />
      <rect x="-72" y="-120" width="144" height="240" rx="2" fill="none" stroke={p.accent} strokeOpacity="0.24" />
      <circle r="38" fill={p.accent} fillOpacity="0.1" stroke={p.accent} strokeOpacity="0.5" />
      <path d="M-11-18 25 0-11 18Z" fill={p.accent} fillOpacity="0.75" />
      <path d="M-72 78h144M-52 96h104M-32 114h64" stroke={p.accent} strokeOpacity="0.18" />
      <path d="M-84-132-104-104M84-132 104-104M-84 132-104 104M84 132 104 104" stroke={p.accent} strokeOpacity="0.35" />
    </g>
  );
}

function Symbol({ kind, p, id }: { kind: SceneKind; p: Palette; id: string }) {
  switch (kind) {
    case "astrology":
      return <Astrology p={p} />;
    case "tarot":
      return <Tarot p={p} />;
    case "vastu":
      return <Vastu p={p} />;
    case "numerology":
      return <Numerology p={p} />;
    case "mobile":
      return <Mobile p={p} id={id} />;
    case "relationship":
      return <Relationship p={p} />;
    case "crystal":
      return <Crystal p={p} id={id} />;
    case "reel":
      return <Reel p={p} />;
  }
}

export function GeneratedScene({
  kind,
  seed = 0,
  className = "",
}: {
  kind: SceneKind;
  seed?: number;
  className?: string;
}) {
  const p = palettes[kind];
  const id = `scene-${kind}-${seed}`;
  const shift = (seed % 5) * 4;

  return (
    <div className={`absolute inset-0 ${className}`}>
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.from} />
            <stop offset="100%" stopColor={p.to} />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="50%" cy="46%" r="56%">
            <stop offset="0%" stopColor={p.glow} stopOpacity="0.36" />
            <stop offset="55%" stopColor={p.glow} stopOpacity="0.1" />
            <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-vignette`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.deep} stopOpacity="0.1" />
            <stop offset="70%" stopColor={p.deep} stopOpacity="0.05" />
            <stop offset="100%" stopColor={p.deep} stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={`${id}-shard`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.line} stopOpacity="0.72" />
            <stop offset="42%" stopColor={p.glow} stopOpacity="0.62" />
            <stop offset="100%" stopColor={p.deep} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.glow} stopOpacity="0.16" />
            <stop offset="100%" stopColor={p.from} stopOpacity="0.6" />
          </linearGradient>
          <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0v40" fill="none" stroke={p.line} strokeOpacity="0.08" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="400" height="400" fill={`url(#${id}-bg)`} />
        <rect width="400" height="400" fill={`url(#${id}-grid)`} />
        <circle cx="200" cy="184" r="176" fill={`url(#${id}-glow)`} />
        <circle
          cx="200"
          cy="184"
          r="150"
          fill="none"
          stroke={p.line}
          strokeOpacity="0.08"
          strokeDasharray="1 10"
        />

        {stars.map(([x, y, r, o], index) => (
          <circle
            key={index}
            cx={x + (index % 2 === 0 ? shift : -shift)}
            cy={y}
            r={r}
            fill={p.line}
            fillOpacity={o}
          />
        ))}

        <g opacity="0.92">
          <Symbol kind={kind} p={p} id={id} />
        </g>

        <rect width="400" height="400" fill={`url(#${id}-vignette)`} />
      </svg>

      <div className="noise pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-3 border border-cream-50/10" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-300/35 to-transparent" />
    </div>
  );
}
