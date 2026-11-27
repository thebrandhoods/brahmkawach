"use client";

import {
  useId,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Media } from "@/components/media";
import { images } from "@/lib/content";

/** Keep trig output identical between Node and the browser. */
const r2 = (value: number) => Math.round(value * 100) / 100;

const beads = Array.from({ length: 22 }, (_, index) => {
  const angle = (index / 22) * Math.PI * 2;
  const rx = 132;
  const ry = 46;
  const rotation = (-18 * Math.PI) / 180;
  const x0 = Math.cos(angle) * rx;
  const y0 = Math.sin(angle) * ry;

  return {
    x: r2(200 + x0 * Math.cos(rotation) - y0 * Math.sin(rotation)),
    y: r2(268 + x0 * Math.sin(rotation) + y0 * Math.cos(rotation)),
  };
});

const jadeBeads = Array.from({ length: 18 }, (_, index) => {
  const angle = (index / 18) * Math.PI * 2;
  const rx = 112;
  const ry = 38;
  const rotation = (22 * Math.PI) / 180;
  const x0 = Math.cos(angle) * rx;
  const y0 = Math.sin(angle) * ry;

  return {
    x: r2(200 + x0 * Math.cos(rotation) - y0 * Math.sin(rotation)),
    y: r2(244 + x0 * Math.sin(rotation) + y0 * Math.cos(rotation)),
  };
});

function CrystalShard({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 60 110"
      className={className}
      style={style}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-shard`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8f2e6" stopOpacity="0.7" />
          <stop offset="40%" stopColor="#8fd3b4" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#3f8f6c" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path d="M30 4 52 44 38 104 18 96 6 40Z" fill={`url(#${id}-shard)`} stroke="#e0c795" strokeOpacity="0.5" />
      <path d="M30 4 26 98M30 4 52 44M6 40l32 58" fill="none" stroke="#f8f2e6" strokeOpacity="0.28" />
      <path d="M30 4 6 40l20 4Z" fill="#f8f2e6" fillOpacity="0.16" />
    </svg>
  );
}

function BraceletScene() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,#1b4b33_0%,#0a2317_48%,#06170e_100%)]">
      <div className="stage-grid-fine absolute inset-0 opacity-40" />
      <div className="absolute left-1/2 top-[42%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream-50/10" />
      <div className="absolute left-1/2 top-[44%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold-300/20" />

      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full animate-float scale-[1.03]"
        aria-hidden
        focusable="false"
      >
        <defs>
          <radialGradient id="hero-bead" cx="34%" cy="26%" r="80%">
            <stop offset="0%" stopColor="#fdfaf3" />
            <stop offset="32%" stopColor="#d8c39a" />
            <stop offset="72%" stopColor="#8b6a3f" />
            <stop offset="100%" stopColor="#3d2c17" />
          </radialGradient>
          <radialGradient id="hero-bead-jade" cx="34%" cy="26%" r="80%">
            <stop offset="0%" stopColor="#e4f7ed" />
            <stop offset="36%" stopColor="#8fd3b4" />
            <stop offset="76%" stopColor="#2d6a50" />
            <stop offset="100%" stopColor="#123a28" />
          </radialGradient>
          <linearGradient id="hero-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7ecd3" />
            <stop offset="45%" stopColor="#c9a970" />
            <stop offset="100%" stopColor="#85652f" />
          </linearGradient>
        </defs>

        <ellipse cx="200" cy="330" rx="142" ry="18" fill="#06170e" opacity="0.55" />
        <ellipse cx="200" cy="326" rx="126" ry="10" fill="#c9a970" opacity="0.08" />

        <g opacity="0.42">
          {jadeBeads.map((bead, index) => (
            <g key={index}>
              <circle cx={bead.x} cy={bead.y} r="10.5" fill="url(#hero-bead-jade)" />
              <circle cx={bead.x - 3} cy={bead.y - 3} r="2.6" fill="#f8f2e6" opacity="0.32" />
            </g>
          ))}
        </g>

        <g>
          {beads.map((bead, index) => (
            <g key={index}>
              <circle cx={bead.x} cy={bead.y + 3} r="14" fill="#06170e" opacity="0.35" />
              {index % 5 === 0 ? (
                <circle cx={bead.x} cy={bead.y} r="8" fill="url(#hero-metal)" />
              ) : (
                <circle cx={bead.x} cy={bead.y} r="13.5" fill="url(#hero-bead)" />
              )}
              <circle cx={bead.x - 4} cy={bead.y - 4} r="3.4" fill="#fdfaf3" opacity="0.42" />
            </g>
          ))}
        </g>

        <g transform="translate(200 320)">
          <rect x="-17" y="-10" width="34" height="20" rx="3" fill="url(#hero-metal)" stroke="#f7ecd3" strokeOpacity="0.35" />
          <path d="M-8-3h16M-8 3h16" stroke="#3d2c17" strokeOpacity="0.45" />
          <path d="M0 12v14" stroke="#c9a970" strokeOpacity="0.65" />
          <path d="M0 26 7 36 0 47-7 36Z" fill="#c9a970" opacity="0.8" />
        </g>

        <circle cx="66" cy="196" r="2.2" fill="#e0c795" opacity="0.7" />
        <circle cx="330" cy="172" r="1.7" fill="#f8f2e6" opacity="0.55" />
        <circle cx="312" cy="356" r="2" fill="#e0c795" opacity="0.5" />
        <circle cx="92" cy="368" r="1.5" fill="#8fd3b4" opacity="0.5" />
      </svg>

      <div className="noise pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-4 border border-cream-50/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest-950/85 to-transparent" />
    </div>
  );
}

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 });

  const x = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const y = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const lightX = useTransform(smoothX, [-0.5, 0.5], [18, 82]);
  const lightY = useTransform(smoothY, [-0.5, 0.5], [12, 88]);
  const light = useMotionTemplate`radial-gradient(42rem circle at ${lightX}% ${lightY}%, rgba(224,199,149,0.2), transparent 62%)`;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.4,
  });
  const sceneY = useTransform(smoothScroll, [0, 1], [0, 70]);
  const sceneScale = useTransform(smoothScroll, [0, 1], [1, 1.06]);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      className="relative isolate h-full min-h-[31rem] overflow-hidden bg-forest-950 sm:min-h-[36rem] lg:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="stage-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(224,199,149,0.14),transparent_38%),radial-gradient(circle_at_22%_82%,rgba(63,143,108,0.18),transparent_42%)]" />

      <motion.div
        aria-hidden
        style={reduce ? undefined : { background: light }}
        className="pointer-events-none absolute inset-0 z-20"
      />

      <motion.div
        style={reduce ? undefined : { y: sceneY, scale: sceneScale }}
        className="absolute inset-0"
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 sm:h-[38rem] sm:w-[38rem]"
        >
          <div className="absolute inset-0 rounded-full border border-cream-50/10" />
          <div className="animate-spin-slow absolute inset-[8%] rounded-full border border-dashed border-gold-300/25" />
          <div className="absolute inset-[21%] rounded-full border border-cream-50/10" />
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold-300/80" />
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 bg-cream-50/50" />
          <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rotate-45 bg-gold-300/50" />
        </div>

        <div className="absolute left-[7%] top-[17%] h-20 w-11 sm:left-[10%] sm:h-24 sm:w-14">
          <CrystalShard className="animate-float h-full w-full opacity-80" />
        </div>
        <div className="absolute right-[8%] top-[28%] h-16 w-9 sm:right-[11%] sm:h-20 sm:w-11">
          <CrystalShard
            className="animate-float h-full w-full opacity-60"
            style={{ animationDelay: "-3.5s" }}
          />
        </div>
        <div className="absolute bottom-[19%] right-[16%] hidden h-12 w-7 sm:block">
          <CrystalShard
            className="animate-float h-full w-full opacity-45"
            style={{ animationDelay: "-6s" }}
          />
        </div>

        <div className="absolute left-1/2 top-1/2 w-[66%] max-w-[23rem] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            style={
              reduce
                ? undefined
                : {
                    x,
                    y,
                    rotateX,
                    rotateY,
                    transformPerspective: 1200,
                  }
            }
            className="relative aspect-square"
          >
            <div aria-hidden className="absolute -inset-2 border border-gold-300/20" />
            <div aria-hidden className="absolute -inset-5 border border-cream-50/10" />
            <div className="relative h-full overflow-hidden border border-gold-300/45 bg-forest-900 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)]">
              <Media
                src={images.hero}
                alt="BrahmKawach bracelet pouch in green silk with a gold emblem"
                sizes="(min-width: 1024px) 26vw, 70vw"
                priority
                tone="forest"
                fallback={<BraceletScene />}
                fill
                imageClassName="object-contain p-2 sm:p-3"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-950/80 via-transparent to-forest-950/20"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-4 border border-cream-50/15"
              />
            </div>
            <span
              aria-hidden
              className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border border-gold-300/40 bg-forest-950"
            />
          </motion.div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-30 bg-linear-to-t from-forest-950 via-transparent to-forest-950/30 lg:bg-linear-to-r lg:from-forest-950 lg:via-transparent lg:to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-30 vignette opacity-70" />

      <div className="absolute left-5 top-6 z-40 hidden items-center gap-3 lg:flex">
        <span className="h-px w-8 bg-gold-300/45" />
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-cream-50/45">
          Est. New Delhi
        </span>
      </div>

      <div className="absolute bottom-6 left-6 z-40 max-w-[15rem] border border-gold-300/25 bg-forest-950/70 p-4 backdrop-blur-md sm:bottom-8 sm:left-8">
        <p className="eyebrow text-gold-300">The collection</p>
        <p className="mt-1.5 font-display text-lg leading-tight text-cream-50">
          Natural crystal bracelets
        </p>
        <p className="mt-1 text-[0.66rem] text-cream-50/55">
          Imported · Chosen by hand
        </p>
      </div>

      <div className="absolute bottom-7 right-7 z-40 hidden h-24 w-24 sm:block">
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden focusable="false">
          <defs>
            <path
              id="hero-seal-path"
              d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
            />
          </defs>
          <g className="animate-spin-slow" style={{ transformOrigin: "50px 50px" }}>
            <text fill="#efdfba" fillOpacity="0.8" fontSize="6.1" letterSpacing="2.1">
              <textPath href="#hero-seal-path">
                NATURAL CRYSTAL · CHOSEN BY HAND ·
              </textPath>
            </text>
          </g>
          <circle cx="50" cy="50" r="25" fill="none" stroke="#e0c795" strokeOpacity="0.3" />
          <circle
            cx="50"
            cy="50"
            r="21"
            fill="none"
            stroke="#e0c795"
            strokeOpacity="0.15"
            strokeDasharray="1 4"
          />
        </svg>
        <Image
          src={images.mark}
          alt=""
          width={320}
          height={210}
          className="absolute left-1/2 top-1/2 h-6 w-auto -translate-x-1/2 -translate-y-1/2 object-contain"
        />
      </div>
    </div>
  );
}
