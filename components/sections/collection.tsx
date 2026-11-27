"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";
import { CrystalStone } from "@/components/crystal-stone";
import { SectionIntro } from "@/components/section-intro";
import {
  crystals,
  ritual,
  whatsappMessageHref,
  type Crystal,
} from "@/lib/content";

const glows: Record<Crystal["tone"], string> = {
  amethyst: "rgba(162,116,207,0.34)",
  rose: "rgba(235,169,189,0.3)",
  tiger: "rgba(201,143,61,0.3)",
  citrine: "rgba(242,198,95,0.3)",
  labradorite: "rgba(127,168,190,0.32)",
};

const accents: Record<Crystal["tone"], string> = {
  amethyst: "#a274cf",
  rose: "#eba9bd",
  tiger: "#c98f3d",
  citrine: "#f2c65f",
  labradorite: "#7fa8be",
};

const sparkles = [
  [22, 28],
  [78, 22],
  [86, 62],
  [14, 70],
  [52, 12],
  [64, 78],
] as const;

export function Collection() {
  const [selectedSlug, setSelectedSlug] = useState(crystals[0].slug);
  const selected = crystals.find((crystal) => crystal.slug === selectedSlug)!;
  const reduce = useReducedMotion();

  return (
    <section
      id="shop"
      className="relative overflow-hidden border-t border-cream-300 bg-cream-100 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_18%,rgba(63,143,108,0.07),transparent_32%)]"
      />

      <div className="container-page relative">
        <SectionIntro
          eyebrow="The collection"
          title="A stone for the state you want to live in."
          description="Five bracelets, each chosen for a different intention. Start with what you need more of, not what looks good in a photograph."
        />

        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative flex min-h-[32rem] flex-col justify-between overflow-hidden border border-forest-800 bg-forest-950 p-6 text-cream-50 sm:min-h-[36rem] sm:p-8">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={selected.slug}
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(58% 52% at 50% 38%, ${glows[selected.tone]}, transparent 72%)`,
                }}
              />
            </AnimatePresence>
            <div aria-hidden className="stage-grid-fine absolute inset-0 opacity-30" />
            <div
              aria-hidden
              className="noise pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-overlay"
            />
            <div aria-hidden className="absolute inset-6 border border-cream-50/10" />

            <motion.div
              key={`rings-${selected.slug}`}
              aria-hidden
              initial={reduce ? false : { opacity: 0.4, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-[43%] h-80 w-80 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96"
            >
              <div className="absolute inset-0 rounded-full border border-gold-300/15" />
              <div className="animate-spin-slow absolute inset-[10%] rounded-full border border-dashed border-cream-50/15" />
              <div className="absolute inset-[24%] rounded-full border border-cream-50/10" />
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold-300/70" />
            </motion.div>

            {sparkles.map(([left, top], index) => (
              <motion.span
                key={index}
                aria-hidden
                className="absolute h-1 w-1 rotate-45 bg-gold-300/60"
                style={{ left: `${left}%`, top: `${top}%` }}
                animate={
                  reduce
                    ? undefined
                    : { opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.25, 0.8] }
                }
                transition={{
                  duration: 4.5 + index,
                  repeat: Infinity,
                  delay: index * 0.35,
                  ease: "easeInOut",
                }}
              />
            ))}

            <div className="relative flex items-center justify-between gap-4">
              <p className="eyebrow text-gold-300/85">Natural crystal</p>
              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-cream-50/40">
                Chosen by hand
              </p>
            </div>

            <div className="relative grid place-items-center py-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.slug}
                  initial={reduce ? false : { opacity: 0, scale: 0.88, rotate: -5, y: 12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={
                    reduce
                      ? undefined
                      : { opacity: 0, scale: 0.94, rotate: 4, y: -8 }
                  }
                  transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.8 }}
                  className="relative"
                >
                  <div
                    aria-hidden
                    className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                    style={{ background: glows[selected.tone] }}
                  />
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <CrystalStone
                      tone={selected.tone}
                      className="relative h-44 w-44 drop-shadow-[0_28px_38px_rgba(0,0,0,0.45)] sm:h-56 sm:w-56"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div aria-live="polite" aria-atomic="true" className="relative max-w-md">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.slug}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-display text-[2rem] leading-none">
                    {selected.name}
                  </p>
                  <p
                    className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: accents[selected.tone] }}
                  >
                    {selected.property}
                  </p>
                  <p className="mt-3 text-[0.86rem] leading-relaxed text-cream-50/65">
                    {selected.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.span
              aria-hidden
              key={`line-${selected.slug}`}
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-6 bottom-0 h-px origin-left sm:inset-x-8"
              style={{
                background: `linear-gradient(to right, ${accents[selected.tone]}, transparent)`,
              }}
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
                Choose an intention
              </h3>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-gold-600/75">
                Five stones
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Choose a crystal"
              className="mt-4 border-t border-cream-300"
            >
              {crystals.map((crystal) => {
                const checked = crystal.slug === selectedSlug;

                return (
                  <label
                    key={crystal.slug}
                    className={`group flex min-h-[4.25rem] cursor-pointer items-center gap-4 border-b border-cream-300 px-2 py-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-forest-950 ${
                      checked ? "bg-cream-50" : "hover:bg-cream-50/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="crystal"
                      value={crystal.slug}
                      checked={checked}
                      onChange={() => setSelectedSlug(crystal.slug)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`grid h-10 w-10 shrink-0 place-items-center border transition-colors ${
                        checked
                          ? "border-gold-500 bg-cream-50"
                          : "border-cream-300 bg-cream-50/60 group-hover:border-gold-500/50"
                      }`}
                    >
                      <CrystalStone
                        tone={crystal.tone}
                        className={`h-8 w-8 transition-opacity ${
                          checked ? "opacity-100" : "opacity-60"
                        }`}
                      />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-xl leading-none transition-colors ${
                          checked
                            ? "text-forest-950"
                            : "text-ink-700 group-hover:text-forest-950"
                        }`}
                      >
                        {crystal.name}
                      </span>
                      <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                        {crystal.property}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`ml-auto grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${
                        checked
                          ? "border-gold-600"
                          : "border-ink-500/45 group-hover:border-forest-950"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          checked ? "bg-gold-600" : "bg-transparent"
                        }`}
                      />
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href={whatsappMessageHref(
                  `Hi Chandan, I would like to ask about the ${selected.name} bracelet — availability, sizing and gifting.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark w-full sm:w-auto"
              >
                Ask about {selected.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <p className="mt-4 max-w-sm text-[0.78rem] leading-relaxed text-ink-500">
                Message the studio on WhatsApp for availability, sizing and
                gifting. Each bracelet is packed by hand.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-cream-300 pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-gold-600">The ritual</p>
              <h3 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05] text-forest-950">
                How a stone becomes a practice.
              </h3>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-500">
              Three quiet steps. No rush, and nothing to prove.
            </p>
          </div>

          <ol className="mt-6 grid gap-px border border-cream-300 bg-cream-300 sm:grid-cols-3">
            {ritual.map((step) => (
              <li
                key={step.title}
                className="group bg-cream-50 p-6 transition-colors hover:bg-cream-100"
              >
                <span
                  aria-hidden
                  className="block h-8 w-px bg-gold-500/45 transition-all duration-500 group-hover:h-12 group-hover:bg-gold-500/70"
                />
                <h4 className="mt-5 font-display text-xl leading-tight text-forest-950">
                  {step.title}
                </h4>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-500">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
