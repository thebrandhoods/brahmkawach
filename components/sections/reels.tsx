"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { ArrowUpRight, Instagram } from "@/components/icons";
import { instagramUrl, reels, type Reel } from "@/lib/content";

function ReelVideo({
  reel,
  videoRef,
  reduce,
}: {
  reel: Reel;
  videoRef: RefObject<HTMLVideoElement | null>;
  reduce: boolean;
}) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !reel.video) return;

    video.muted = true;

    if (reduce) {
      video.pause();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      void video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce, reel.video, videoRef]);

  if (!reel.video) return null;

  return (
    <video
      ref={videoRef}
      src={reel.video}
      poster={reel.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      disablePictureInPicture
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
    />
  );
}

function ReelCard({
  reel,
  duplicate,
}: {
  reel: Reel;
  duplicate: boolean;
}) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <li className="group w-[clamp(12rem,20vw,17rem)] shrink-0">
      <a
        href={reel.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={duplicate ? -1 : undefined}
        className="block focus-visible:outline-offset-4"
      >
        <span className="relative block aspect-[9/16] overflow-hidden border border-cream-50/12 bg-forest-900 transition-colors duration-300 group-hover:border-gold-300/50">
          <ReelVideo reel={reel} videoRef={videoRef} reduce={Boolean(reduce)} />

          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-950/95 via-forest-950/10 to-forest-950/25"
          />

          <span className="absolute left-3 top-3 border border-cream-50/20 bg-forest-950/55 px-2 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-cream-50/85 backdrop-blur-sm">
            {reel.topic}
          </span>
          <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-cream-50/25 bg-forest-950/40 text-cream-50/85 backdrop-blur-sm">
            <Instagram className="h-3.5 w-3.5" />
          </span>

          <span className="absolute inset-x-3 bottom-3">
            <span className="block font-display text-[1.12rem] leading-[1.1] text-cream-50">
              {reel.title}
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-cream-50/60">
              Watch on Instagram
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}

export function ReelsRail() {
  return (
    <section
      id="reels"
      className="relative overflow-hidden bg-forest-950 py-20 text-cream-50 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(224,199,149,0.11),transparent_34%),radial-gradient(circle_at_12%_88%,rgba(63,143,108,0.12),transparent_38%)]"
      />
      <div aria-hidden className="stage-grid absolute inset-0 opacity-20" />
      <div
        aria-hidden
        className="noise pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-gold-300/40" />
              <p className="eyebrow text-cream-50/60">Reels</p>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.01em]">
              Notes from the studio.
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cream-50/65">
              Short films on bracelets, Vastu and the work behind them. They
              play on their own, on a quiet loop.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <Instagram className="h-4 w-4" />
              Follow on Instagram
            </a>
            <p className="hidden items-center gap-2.5 text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-cream-50/35 sm:flex">
              <span aria-hidden className="h-1 w-1 rotate-45 bg-gold-300/60" />
              Autoplay · muted · loops
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1800px] sm:mt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-forest-950 to-transparent sm:w-24"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-forest-950 to-transparent sm:w-24"
        />

        <div className="reels-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              aria-label={copy === 0 ? "Instagram reels" : undefined}
              className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
            >
              {reels.map((reel) => (
                <ReelCard
                  key={`${copy}-${reel.id}`}
                  reel={reel}
                  duplicate={copy > 0}
                />
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container-page relative">
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cream-50/10 pt-5">
          <p className="flex items-center gap-2.5 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-cream-50/40">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-300/70" />
            Playing on a loop · hover to pause
          </p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-cream-50/55 transition-colors hover:text-cream-50"
          >
            More on @chandangirdharbb
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
