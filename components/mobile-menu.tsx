"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Close,
  Facebook,
  Instagram,
  MapPin,
  WhatsApp,
  YouTube,
} from "@/components/icons";
import {
  contact,
  facebookUrl,
  images,
  instagramUrl,
  navigation,
  youtubeUrl,
} from "@/lib/content";
import { useDialog, useScrollLock } from "@/lib/use-dialog";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useDialog(open);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionHref = (href: string) =>
    isHome || !href.startsWith("#") ? href : `/${href}`;
  useScrollLock(open);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="mobile-menu-title"
      onClose={onClose}
      className="relative m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-forest-950 p-0 text-cream-50"
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_84%_12%,rgba(224,199,149,0.12),transparent_34%),radial-gradient(circle_at_12%_86%,rgba(63,143,108,0.14),transparent_40%)]" />
      <div aria-hidden className="stage-grid pointer-events-none fixed inset-0 opacity-20" />
      <div aria-hidden className="noise pointer-events-none fixed inset-0 opacity-[0.05] mix-blend-overlay" />

      <div className="relative flex min-h-full flex-col">
        <div className="container-page flex h-[72px] shrink-0 items-center justify-between border-b border-cream-50/10">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3"
            aria-label="BrahmKawach — home"
          >
            <Image
              src={images.mark}
              alt=""
              width={320}
              height={210}
              className="h-10 w-auto object-contain"
            />
            <span className="leading-none">
              <span className="block font-wordmark text-[1rem] font-semibold uppercase leading-none tracking-[0.12em] text-gold-100 sm:text-[1.08rem]">
                BrahmKawach
              </span>
              <span className="mt-1.5 block text-[0.47rem] font-medium tracking-[0.32em] text-cream-50/55">
                BY SATVA VASTU STUDIO
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="icon-btn -mr-2 text-cream-50/80"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <h2 id="mobile-menu-title" className="sr-only">
          Site menu
        </h2>

        <nav aria-label="Mobile" className="container-page flex-1 py-8">
          <ul className="divide-y divide-cream-50/10 border-y border-cream-50/10">
            {navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={sectionHref(item.href)}
                  onClick={onClose}
                  className="group flex items-center gap-4 py-4"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-300/50 transition-colors group-hover:border-gold-200"
                  />
                  <span className="font-display text-[1.75rem] leading-none transition-colors group-hover:text-gold-200">
                    {item.label}
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 self-center text-gold-300/50 transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <a
              href="/consultations"
              onClick={onClose}
              className="btn btn-gold w-full"
            >
              Book a consultation
            </a>
            <a
              href={sectionHref("#shop")}
              onClick={onClose}
              className="btn btn-outline-light w-full"
            >
              Explore the collection
            </a>
          </div>
        </nav>

        <div className="container-page shrink-0 border-t border-cream-50/10 py-6">
          <ul className="grid gap-3 text-sm text-cream-50/70">
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-gold-400" />
              {contact.location}
            </li>
            <li>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-cream-50"
              >
                <Instagram className="h-4 w-4 text-gold-400" />
                @chandangirdharbb
              </a>
            </li>
            <li>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-cream-50"
              >
                <WhatsApp className="h-4 w-4 text-gold-400" />
                WhatsApp · {contact.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-cream-50"
              >
                <Facebook className="h-4 w-4 text-gold-400" />
                Facebook · Satvastustudio53
              </a>
            </li>
            <li>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-cream-50"
              >
                <YouTube className="h-4 w-4 text-gold-400" />
                YouTube · @Satvavastustudio
              </a>
            </li>
          </ul>
          <p className="mt-4 text-[0.56rem] font-semibold uppercase tracking-[0.22em] text-cream-50/35">
            By appointment · {contact.location}
          </p>
        </div>
      </div>
    </dialog>
  );
}
