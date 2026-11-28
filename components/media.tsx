"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Tone =
  | "forest"
  | "amethyst"
  | "portrait"
  | "amber"
  | "sunset"
  | "emerald";

const tones: Record<Tone, string> = {
  forest: "bg-[#0b2a1c]",
  amethyst: "bg-[#332442]",
  portrait: "bg-[#39291d]",
  amber: "bg-[#3a2914]",
  sunset: "bg-[#382027]",
  emerald: "bg-[#102f22]",
};

type MediaProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  tone?: Tone;
  icon?: ReactNode;
  fallback?: ReactNode;
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  fill?: boolean;
};

export function Media({
  src,
  alt,
  sizes,
  priority = false,
  tone = "forest",
  icon,
  fallback,
  className = "",
  imageClassName = "",
  objectPosition,
  fill = false,
}: MediaProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // A cached image can finish loading before hydration attaches onLoad.
  useEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) return;

    if (image.naturalWidth === 0) setFailed(true);
    else setReady(true);
  }, []);

  return (
    <div
      role="img"
      aria-label={alt}
      aria-busy={!ready && !failed && !fallback}
      className={`overflow-hidden bg-forest-900 ${
        fill ? "absolute inset-0" : "relative"
      } ${className}`}
    >
      <div aria-hidden className={`absolute inset-0 ${tones[tone]}`}>
        {fallback ? (
          fallback
        ) : (
          <>
            <div className="absolute inset-3 border border-cream-50/10" />
            {icon ? (
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid place-items-center gap-3 text-cream-50/40">
                  <span className="grid h-20 w-20 place-items-center border border-cream-50/15 [&_svg]:h-8 [&_svg]:w-8">
                    {icon}
                  </span>
                  <span className="text-[0.55rem] font-semibold uppercase tracking-[0.22em]">
                    BrahmKawach
                  </span>
                </div>
              </div>
            ) : null}
            {!ready && !failed && !icon ? (
              <div className="absolute inset-0 grid place-items-center">
                <span className="h-6 w-6 animate-pulse rounded-full border border-cream-50/40" />
              </div>
            ) : null}
            {failed && process.env.NODE_ENV === "development" ? (
              <span className="absolute bottom-2 left-2 rounded-sm bg-forest-950/75 px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-cream-50/75">
                {src}
              </span>
            ) : null}
          </>
        )}
      </div>

      <Image
        ref={imageRef}
        src={src}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        onLoad={() => setReady(true)}
        onError={() => setFailed(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={`object-cover transition-opacity duration-700 ease-out ${
          ready && !failed ? "opacity-100" : "opacity-0"
        } ${imageClassName}`}
      />
    </div>
  );
}
