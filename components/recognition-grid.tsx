import { Media } from "@/components/media";
import { recognition } from "@/lib/content";

/**
 * Shared proof strip for the About section and the consultation profile.
 * Uses the same real moments, with a designed fallback if an image fails.
 */
export function RecognitionGrid({ dense = false }: { dense?: boolean }) {
  return (
    <ul
      className={`grid gap-4 sm:grid-cols-2 ${
        dense ? "" : "lg:grid-cols-4"
      }`}
    >
      {recognition.map((moment) => {
        const wide = moment.wide === true;

        return (
          <li
            key={moment.title}
            className={`group flex h-full flex-col border border-cream-300 bg-cream-50 transition-colors duration-300 hover:border-forest-950/30 ${
              wide ? "sm:col-span-2 lg:col-span-4" : ""
            }`}
          >
            <div
              className={`relative overflow-hidden bg-forest-900 ${
                wide ? "aspect-[16/9]" : "aspect-[4/5]"
              }`}
            >
              <Media
                src={moment.image}
                alt={moment.imageAlt}
                sizes={
                  wide
                    ? "(min-width: 1024px) 90vw, 100vw"
                    : dense
                      ? "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                }
                tone="forest"
                className="h-full"
                objectPosition={moment.focal}
                imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />

              <span className="absolute left-3 top-3 border border-cream-50/20 bg-forest-950/60 px-2 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-cream-50/85 backdrop-blur-sm">
                {moment.label}
              </span>
            </div>

            <div
              className={`flex flex-1 flex-col p-4 ${
                wide
                  ? "sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  : ""
              }`}
            >
              <p className="font-display text-[1.3rem] leading-[1.1] text-forest-950">
                {moment.title}
              </p>
              <p className="mt-2 text-[0.55rem] font-semibold uppercase leading-relaxed tracking-[0.13em] text-gold-600">
                {moment.caption}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
