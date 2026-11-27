"use client";

import { WhatsApp } from "@/components/icons";
import { contact } from "@/lib/content";

/**
 * Persistent WhatsApp call-to-action. Kept fixed so it survives every section
 * scroll and stays out of the reading flow.
 */
export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Satva Vastu Studio on WhatsApp at ${contact.whatsapp}`}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#128c7e] text-white shadow-[0_20px_45px_-12px_rgba(18,140,126,0.75)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128c7e] sm:bottom-8 sm:right-8"
    >
      <span aria-hidden className="relative flex">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#128c7e] opacity-30" />
        <WhatsApp className="relative h-6 w-6" />
      </span>
    </a>
  );
}
