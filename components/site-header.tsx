"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Instagram,
  Menu,
  Search,
  WhatsApp,
} from "@/components/icons";
import { MobileMenu } from "@/components/mobile-menu";
import { SiteSearch } from "@/components/site-search";
import {
  contact,
  formatPrice,
  images,
  instagramUrl,
  navigation,
  services,
} from "@/lib/content";

const sectionIds = [
  "home",
  "about",
  "consultations",
  "shop",
  "reels",
  "contact",
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionHref = (href: string) =>
    isHome || !href.startsWith("#") ? href : `/${href}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const consultRef = useRef<HTMLDivElement>(null);
  const consultButtonRef = useRef<HTMLButtonElement>(null);
  const consultMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      setScrolled(window.scrollY > 12);

      const line = window.innerHeight * 0.38;
      let current = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) current = id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        update();
        frame = 0;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!consultOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!consultRef.current?.contains(event.target as Node)) {
        setConsultOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConsultOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [consultOpen]);

  useEffect(() => {
    if (!consultOpen) return;

    const menu = consultMenuRef.current;
    if (!menu) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const items = Array.from(menu.querySelectorAll<HTMLAnchorElement>("a"));

      if (event.key === "Escape") {
        event.preventDefault();
        setConsultOpen(false);
        consultButtonRef.current?.focus();
        return;
      }

      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();

      const index = items.indexOf(document.activeElement as HTMLAnchorElement);
      const next =
        event.key === "ArrowDown"
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;

      items[next]?.focus();
    };

    menu.addEventListener("keydown", onKeyDown);
    return () => menu.removeEventListener("keydown", onKeyDown);
  }, [consultOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;

      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      setConsultOpen(false);
      setMenuOpen(false);
      setSearchOpen(true);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const openSearch = () => {
    setConsultOpen(false);
    setMenuOpen(false);
    setSearchOpen(true);
  };

  const openMenu = () => {
    setConsultOpen(false);
    setSearchOpen(false);
    setMenuOpen(true);
  };

  const isActive = (href: string) => active === href.slice(1);

  return (
    <header
      className={`sticky top-0 z-50 border-b text-cream-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-cream-50/10 bg-forest-950/95 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-transparent bg-forest-950"
      }`}
    >
      <div className="container-page flex h-[72px] items-center gap-4 lg:gap-8">
        <a
          href={isHome ? "#home" : "/"}
          className="group flex shrink-0 items-center gap-3"
        >
          <Image
            src={images.mark}
            alt=""
            width={320}
            height={210}
            priority
            className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
          <span className="leading-none">
            <span className="block font-display text-[1.35rem] leading-none tracking-wide">
              BrahmKawach
            </span>
            <span className="mt-1.5 block text-[0.47rem] font-medium tracking-[0.32em] text-cream-50/55">
              BY SATVA VASTU STUDIO
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-6 text-[0.8rem] lg:flex xl:gap-8"
        >
          {navigation.slice(0, 2).map((item) => (
            <a
              key={item.label}
              href={sectionHref(item.href)}
              className="nav-link"
              data-active={isActive(item.href) ? "true" : undefined}
              aria-current={isActive(item.href) ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}

          <div ref={consultRef} className="relative">
            <button
              ref={consultButtonRef}
              type="button"
              className="nav-link inline-flex items-center gap-1.5"
              aria-haspopup="true"
              aria-expanded={consultOpen}
              aria-controls="consultations-menu"
              data-active={
                active === "consultations" || pathname === "/consultations"
                  ? "true"
                  : undefined
              }
              onClick={() => setConsultOpen((value) => !value)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                setConsultOpen(true);
                requestAnimationFrame(() =>
                  consultMenuRef.current
                    ?.querySelector<HTMLAnchorElement>("a")
                    ?.focus(),
                );
              }}
            >
              Consultations
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  consultOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {consultOpen ? (
              <div
                ref={consultMenuRef}
                id="consultations-menu"
                className="animate-rise absolute left-1/2 top-full z-50 mt-3 w-[20rem] -translate-x-1/2 border border-gold-300/20 bg-forest-900 p-2 shadow-2xl"
                style={{ animationDuration: "0.2s" }}
              >
                <span
                  aria-hidden
                  className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-gold-300/20 bg-forest-900"
                />
                <ul>
                  {services.map((service) => (
                    <li key={service.slug}>
                      <a
                        href={sectionHref(`#service-${service.slug}`)}
                        onClick={() => setConsultOpen(false)}
                        className="group flex items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:bg-white/5"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[0.8rem] text-cream-50/80 transition-colors group-hover:text-cream-50">
                            {service.title}
                          </span>
                          <span className="mt-0.5 block text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-cream-50/40">
                            {formatPrice(service.price)}
                          </span>
                        </span>
                        {service.featured ? (
                          <span className="shrink-0 border border-gold-300/25 px-1.5 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-gold-300">
                            Popular
                          </span>
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold-300/60 opacity-0 transition-opacity group-hover:opacity-100" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="/consultations"
                  onClick={() => setConsultOpen(false)}
                  className="mt-1 flex items-center justify-between border-t border-cream-50/10 px-3.5 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gold-200 transition-colors hover:text-gold-100"
                >
                  Full profile & booking
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : null}
          </div>

          {navigation.slice(3, 5).map((item) => (
            <a
              key={item.label}
              href={sectionHref(item.href)}
              className="nav-link"
              data-active={isActive(item.href) ? "true" : undefined}
              aria-current={isActive(item.href) ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-4">
          <button
            type="button"
            onClick={openSearch}
            className="group hidden h-10 items-center gap-2 border border-cream-50/15 px-3 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-cream-50/65 transition-colors hover:border-gold-300/40 hover:text-cream-50 md:flex"
            aria-label="Search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            aria-keyshortcuts="/"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
            <kbd className="ml-1 border border-cream-50/15 px-1.5 py-0.5 text-[0.55rem] font-medium text-cream-50/45">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={openSearch}
            className="icon-btn md:hidden"
            aria-label="Search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            aria-keyshortcuts="/"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn hidden xl:grid"
            aria-label="BrahmKawach on Instagram"
          >
            <Instagram className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn hidden xl:grid"
            aria-label="Chat with BrahmKawach on WhatsApp"
          >
            <WhatsApp className="h-[18px] w-[18px]" />
          </a>

          <a
            href="/consultations"
            className="btn btn-gold ml-2 hidden lg:inline-flex"
          >
            Book a consultation
          </a>

          <button
            type="button"
            onClick={openMenu}
            className="icon-btn -mr-2 lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold-300/40 to-transparent transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
