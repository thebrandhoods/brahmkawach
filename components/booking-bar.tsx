import { formatPrice, payments } from "@/lib/content";
import { consultingProfile } from "@/lib/consulting";

export function BookingBar() {
  return (
    <div className="relative z-50 overflow-hidden border-b border-gold-500/25 bg-forest-950 text-cream-50">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #e0c795 0 1px, transparent 1px 26px), repeating-linear-gradient(-45deg, #e0c795 0 1px, transparent 1px 26px)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-60%,rgba(224,199,149,0.22),transparent_62%)]"
      />

      <a
        href={payments.consultation}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book a private ${consultingProfile.duration} consultation starting at ${formatPrice(consultingProfile.price)} including GST on Razorpay`}
        className="group container-page relative flex flex-col items-center gap-2.5 py-4 text-center transition-colors duration-300 hover:bg-white/[0.04] focus-visible:bg-white/[0.06] focus-visible:outline-none sm:gap-2 sm:py-5"
      >
        <span className="flex items-center justify-center gap-3.5 sm:gap-8">
          <span
            aria-hidden
            className="hidden h-px w-8 bg-linear-to-r from-transparent to-gold-300/60 transition-colors duration-300 group-hover:to-gold-200 sm:block sm:w-24"
          />
          <span className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
            <span className="flex items-baseline gap-x-3 whitespace-nowrap">
              <span className="font-display text-[clamp(1.7rem,5.6vw,2.7rem)] leading-[0.9] tracking-[-0.02em] text-gold-100 transition-colors duration-300 group-hover:text-gold-200">
                Starting with
              </span>
              <span className="font-display text-[clamp(1.7rem,5.6vw,2.7rem)] leading-[0.9] tracking-[-0.02em] tabular-nums text-gold-100 transition-colors duration-300 group-hover:text-gold-200">
                {formatPrice(consultingProfile.price)}
              </span>
            </span>
            <span className="font-display text-[clamp(1.7rem,5.6vw,2.7rem)] leading-[0.9] tracking-[-0.02em] text-gold-100 transition-colors duration-300 group-hover:text-gold-200">
              {consultingProfile.gstNote}
            </span>
          </span>
          <span
            aria-hidden
            className="hidden h-px w-8 bg-linear-to-l from-transparent to-gold-300/60 transition-colors duration-300 group-hover:to-gold-200 sm:block sm:w-24"
          />
        </span>

        <span className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 leading-none">
          <span className="text-[0.52rem] font-semibold uppercase tracking-[0.26em] text-cream-50/75 transition-colors duration-300 group-hover:text-cream-50">
            Private consultation
          </span>
          <span aria-hidden className="h-2.5 w-px bg-gold-300/30" />
          <span className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-cream-50/55">
            {consultingProfile.duration}
          </span>
          <span
            aria-hidden
            className="hidden h-2.5 w-px bg-gold-300/20 sm:block"
          />
          <span className="hidden text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-cream-50/35 sm:inline">
            Speaks {consultingProfile.languages.join(" · ")}
          </span>
        </span>
      </a>
    </div>
  );
}
