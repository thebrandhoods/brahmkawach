"use client";

import { Command } from "cmdk";
import { useLenis } from "lenis/react";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowRight, Close, Search } from "@/components/icons";
import {
  bracelets,
  contact,
  facebookUrl,
  formatPrice,
  instagramUrl,
  navigation,
  reels,
  services,
  youtubeUrl,
} from "@/lib/content";
import { useDialog, useScrollLock } from "@/lib/use-dialog";

type GroupId = "sections" | "consultations" | "bracelets" | "reels" | "studio";

type SearchEntry = {
  title: string;
  meta: string;
  href: string;
  keywords: string;
  group: GroupId;
  external?: boolean;
};

const groupLabels: Record<GroupId, string> = {
  sections: "Sections",
  consultations: "Consultations",
  bracelets: "Bracelets",
  reels: "Reels",
  studio: "Studio",
};

const groupOrder: GroupId[] = [
  "sections",
  "consultations",
  "bracelets",
  "reels",
  "studio",
];

const defaultCaps: Record<GroupId, number> = {
  sections: 6,
  consultations: 3,
  bracelets: 3,
  reels: 2,
  studio: 0,
};

const entries: SearchEntry[] = [
  {
    title: "Chandan Girdhar — profile & booking",
    meta: "Consultation · ₹11,000 / 15 min",
    href: "/consultations",
    keywords:
      "chandan girdhar astrologer numerologist vastu consultant spiritual guide book consultation profile",
    group: "sections",
  },
  ...navigation.map((item) => ({
    title: item.label,
    meta: "Section",
    href: item.href,
    keywords: "navigate page",
    group: "sections" as const,
  })),
  ...services.map((service) => ({
    title: service.title,
    meta: `Consultation · from ${formatPrice(service.price)}`,
    href: `#service-${service.slug}`,
    keywords: service.description,
    group: "consultations" as const,
  })),
  ...bracelets.map((bracelet) => ({
    title: bracelet.name,
    meta: `Bracelet · ${bracelet.property}`,
    href: "#shop",
    keywords: bracelet.description,
    group: "bracelets" as const,
  })),
  ...reels.map((reel) => ({
    title: reel.title,
    meta: `Reel · ${reel.topic}`,
    href: "#reels",
    keywords: reel.topic,
    group: "reels" as const,
  })),
  {
    title: "Call the studio",
    meta: contact.phone,
    href: contact.phoneHref,
    keywords: "phone call contact",
    group: "studio",
  },
  {
    title: "Chat on WhatsApp",
    meta: contact.whatsapp,
    href: contact.whatsappHref,
    keywords: "whatsapp chat message",
    group: "studio",
  },
  {
    title: "Instagram",
    meta: "@chandangirdharbb",
    href: instagramUrl,
    keywords: "reels social media",
    group: "studio",
    external: true,
  },
  {
    title: "Facebook",
    meta: "Satvastustudio53",
    href: facebookUrl,
    keywords: "facebook social media",
    group: "studio",
    external: true,
  },
  {
    title: "YouTube",
    meta: "@Satvavastustudio",
    href: youtubeUrl,
    keywords: "youtube videos reels",
    group: "studio",
    external: true,
  },
];

const suggestions = ["Vastu", "Amethyst", "Astrology", "Reels"];

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="grid h-5 min-w-5 place-items-center border border-cream-300 bg-cream-100 px-1 text-[0.55rem] font-semibold text-ink-500">
      {children}
    </kbd>
  );
}

export function SiteSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useDialog(open);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingRef = useRef<string | null>(null);
  const lenis = useLenis();
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (open) return;

    const href = pendingRef.current;
    if (!href) return;
    pendingRef.current = null;

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    const frame = requestAnimationFrame(() => {
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [open, lenis]);

  const normalized = query.trim().toLowerCase();

  const groups = useMemo(() => {
    const visible = entries.filter((entry) =>
      `${entry.title} ${entry.meta} ${entry.keywords}`
        .toLowerCase()
        .includes(normalized),
    );

    return groupOrder
      .map((group) => {
        const cap = normalized ? 6 : defaultCaps[group];
        return {
          id: group,
          items: visible.filter((entry) => entry.group === group).slice(0, cap),
        };
      })
      .filter((group) => group.items.length > 0);
  }, [normalized]);

  const resultCount = groups.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  const handleClose = () => {
    setQuery("");
    pendingRef.current = null;
    onClose();
  };

  const handleDialogClose = () => {
    setQuery("");
    onClose();
  };

  const runEntry = (entry: SearchEntry) => {
    setQuery("");

    if (entry.href.startsWith("#")) {
      if (pathname !== "/") {
        onClose();
        router.push(`/${entry.href}`);
        return;
      }

      pendingRef.current = entry.href;
      onClose();
      return;
    }

    onClose();

    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
      return;
    }

    router.push(entry.href);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-title"
      onClose={handleDialogClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
      className="m-auto w-[min(94vw,46rem)] max-w-none overflow-hidden border border-gold-500/20 bg-cream-50 p-0 text-forest-950 shadow-[0_50px_140px_-40px_rgba(0,0,0,0.65)]"
    >
      <h2 id="search-title" className="sr-only">
        Search the studio
      </h2>

      <div aria-hidden className="h-[3px] bg-linear-to-r from-gold-600 via-gold-300 to-gold-600" />

      <Command
        label="Search the studio"
        shouldFilter={false}
        loop
        className="flex flex-col"
      >
        <div className="flex items-center gap-3 border-b border-cream-300 px-5 py-3.5 sm:px-6">
          <Search className="h-5 w-5 shrink-0 text-gold-600" />
          <Command.Input
            ref={inputRef}
            value={query}
            onValueChange={setQuery}
            placeholder="Try “vastu”, “amethyst” or “reels”"
            autoComplete="off"
            spellCheck={false}
            className="h-10 w-full bg-transparent text-[0.98rem] text-forest-950 placeholder:text-ink-500/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="grid h-9 w-9 shrink-0 place-items-center text-forest-950/55 transition-colors hover:bg-forest-950/5 hover:text-forest-950"
          >
            <Close className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 px-5 pt-4 sm:px-6">
          <p
            aria-live="polite"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink-500"
          >
            {normalized
              ? `${resultCount} ${resultCount === 1 ? "result" : "results"}`
              : "Start here"}
          </p>
          <p className="hidden text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-gold-600/75 sm:block">
            Sections · sessions · bracelets
          </p>
        </div>

        <Command.List
          data-lenis-prevent
          className="max-h-[54vh] overflow-y-auto overscroll-contain p-2 sm:p-3"
        >
          {groups.length > 0 ? (
            groups.map((group) => (
              <Command.Group
                key={group.id}
                value={group.id}
                className="py-1"
              >
                <p className="px-3 pb-1.5 pt-2 text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-gold-600/80">
                  {groupLabels[group.id]}
                </p>

                {group.items.map((entry) => (
                  <Command.Item
                    key={`${group.id}-${entry.title}`}
                    value={`${group.id}:${entry.title}`}
                    onSelect={() => runEntry(entry)}
                    className="group flex min-h-11 cursor-pointer items-center gap-3 rounded-[2px] px-3 py-2.5 text-left outline-none transition-colors data-[selected=true]:bg-cream-200"
                  >
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-600/60 transition-colors group-data-[selected=true]:bg-gold-600"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.9rem] font-medium text-forest-950">
                        {entry.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-ink-500">
                        {entry.meta}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold-600 opacity-0 transition-opacity group-data-[selected=true]:opacity-100" />
                  </Command.Item>
                ))}
              </Command.Group>
            ))
          ) : (
            <div className="px-3 py-8 text-center">
              <p className="font-display text-2xl leading-tight text-forest-950">
                Nothing matched “{query.trim()}”.
              </p>
              <p className="mt-2 text-sm text-ink-500">
                Try one of these instead:
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="min-h-9 border border-cream-300 px-3 py-1.5 text-xs font-medium text-forest-950 transition-colors hover:border-gold-500 hover:bg-cream-100"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Command.List>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cream-300 px-5 py-3 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-ink-500 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              <span className="hidden sm:inline">Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span className="hidden sm:inline">Open</span>
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Kbd>esc</Kbd>
              Close
            </span>
          </div>
          <span className="hidden text-gold-600/70 sm:block">BrahmKawach</span>
        </div>
      </Command>
    </dialog>
  );
}
