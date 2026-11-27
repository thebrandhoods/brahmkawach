const GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export function ZodiacWheel({ className }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden
      focusable="false"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="200" cy="200" r="196" strokeWidth="1" />
      <circle cx="200" cy="200" r="178" strokeWidth="1.4" />
      <circle cx="200" cy="200" r="136" strokeWidth="1" />
      <circle cx="200" cy="200" r="104" strokeWidth="1" />
      <circle cx="200" cy="200" r="62" strokeWidth="1" />

      {ticks.map((deg) => (
        <line
          key={deg}
          x1="200"
          y1="24"
          x2="200"
          y2={deg % 30 === 0 ? "38" : "32"}
          strokeWidth="0.9"
          transform={`rotate(${deg} 200 200)`}
        />
      ))}

      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={`spoke-${i}`}
          x1="200"
          y1="104"
          x2="200"
          y2="178"
          strokeWidth="0.8"
          transform={`rotate(${i * 30 + 15} 200 200)`}
        />
      ))}

      {GLYPHS.map((glyph, i) => (
        <g key={glyph} transform={`rotate(${i * 30 + 15} 200 200)`}>
          <text
            x="200"
            y="60"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="18"
            fill="currentColor"
            stroke="none"
            fontFamily="Georgia, serif"
          >
            {glyph}
          </text>
        </g>
      ))}

      <g transform="translate(200 200)">
        {rays.map((deg) => (
          <line
            key={`ray-${deg}`}
            x1="0"
            y1="-22"
            x2="0"
            y2={deg % 45 === 0 ? "-38" : "-30"}
            strokeWidth="1.1"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="18" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="13" strokeWidth="0.9" />
        <path
          d="M-6.5 -2.5c1.6-2 3.8-3 6.5-3s4.9 1 6.5 3M-4.5 4.5c1.4 1.4 2.9 2.1 4.5 2.1s3.1-.7 4.5-2.1"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
