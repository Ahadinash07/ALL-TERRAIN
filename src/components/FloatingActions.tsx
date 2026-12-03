"use client";

import { Phone, ClipboardList } from "lucide-react";
import { BUSINESS_INFO, getWhatsAppUrl } from "@/data/site-data";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { scrollToEstimate } from "@/lib/estimate-bridge";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.47 1.71 6.41L3.1 28.98l6.73-1.76a12.76 12.76 0 0 0 6.18 1.59h.01c7.07 0 12.81-5.74 12.81-12.81 0-3.42-1.33-6.64-3.75-9.06A12.73 12.73 0 0 0 16.01 3.2Zm7.48 18.23c-.32.9-1.85 1.71-2.55 1.81-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.81-1.64-6.3-5.48-6.49-5.73-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51.01.73.01.24 0 .55-.09.86.66.32.77 1.09 2.66 1.18 2.85.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.98 1.62 2.11 2.62 1.45 1.29 2.68 1.69 3.06 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.73.44.1.16.1.92-.22 1.82Z" />
    </svg>
  );
}

export function FloatingActions() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      {/* 17. Mandatory Floating WhatsApp Button (Visible on desktop, tablet, and mobile above mobile CTA bar) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("floating_button")}
        aria-label="Chat on WhatsApp for a free tree service estimate"
        className="fixed bottom-[82px] right-4 md:bottom-6 md:right-6 z-40 group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#072312] shadow-[0_10px_28px_rgba(0,0,0,0.28)] border-2 border-white transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none hidden md:block absolute right-16 whitespace-nowrap rounded-lg bg-[#102D20] px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>

      {/* 18. Mandatory Mobile Fixed Bottom CTA Bar */}
      <nav
        aria-label="Mobile quick contact bar"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-black/10 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.16)]"
      >
        <a
          href={BUSINESS_INFO.phoneHref}
          onClick={() => trackPhoneClick("mobile_bottom_bar")}
          aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
          className="flex flex-col items-center justify-center gap-1 bg-[#173F2B] py-3 px-2 text-white active:bg-[#0C2318]"
        >
          <Phone className="h-5 w-5 text-[#F28C28]" aria-hidden="true" />
          <span className="text-[11px] font-extrabold tracking-wide">CALL</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_bottom_bar")}
          className="flex flex-col items-center justify-center gap-1 bg-[#25D366] py-3 px-2 text-[#072312] active:brightness-95"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="text-[11px] font-extrabold tracking-wide">
            WHATSAPP
          </span>
        </a>

        <button
          type="button"
          onClick={() => scrollToEstimate({ placement: "mobile_bottom_bar" })}
          className="flex flex-col items-center justify-center gap-1 bg-[#F28C28] py-3 px-2 text-[#102D20] active:bg-[#DF7B18] cursor-pointer"
        >
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-extrabold tracking-wide">
            FREE QUOTE
          </span>
        </button>
      </nav>
    </>
  );
}
