"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS, getWhatsAppUrl } from "@/data/site-data";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[0_4px_24px_-8px_rgba(16,45,32,0.12)] backdrop-blur-md border-b border-[#E6E1D5]"
          : "bg-white border-b border-[#ECE7DC]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-20">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0 group"
          aria-label="All Terrain Tree Service Inc. Home"
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-lg border border-[#E5E0D5] bg-white shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
            <Image
              src="/images/brand-logo.webp"
              alt="All Terrain Tree Service Inc."
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-sm sm:text-base font-bold tracking-tight text-[#173F2B]">
              ALL TERRAIN
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#6B7280] uppercase">
              Tree Service Inc.
            </span>
          </div>
        </a>

        {/* Center Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#252525]/85 hover:text-[#173F2B] transition-colors duration-150 py-2 whitespace-nowrap relative after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#F28C28] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            onClick={() => trackPhoneClick("sticky_header")}
            aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#173F2B]/20 bg-[#FAF8F3] px-4 py-2.5 text-sm font-bold text-[#173F2B] hover:bg-[#173F2B] hover:text-white hover:border-[#173F2B] transition-all duration-200 whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToEstimate({ placement: "sticky_header" })}
            className="rounded-lg bg-[#F28C28] px-5 py-2.5 text-sm font-bold text-[#0C2318] shadow-[0_6px_18px_-6px_rgba(242,140,40,0.55)] hover:bg-[#DC7814] transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            GET A FREE ESTIMATE
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-[#E5E0D5] p-2 text-[#173F2B] hover:bg-[#F4F1E8] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            onClick={() => trackPhoneClick("mobile_header")}
            aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#173F2B] px-3.5 py-2 text-xs font-bold text-white shadow-xs active:scale-[0.98]"
          >
            <Phone className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#E5E0D5] p-2 text-[#173F2B] hover:bg-[#F4F1E8] cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-label="Mobile Navigation"
        className={`xl:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#E5E0D5] bg-white ${
          mobileOpen ? "max-h-[520px] opacity-100 shadow-lg" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 divide-y divide-[#F0ECE1]">
          <div className="pb-3 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#252525] hover:bg-[#F4F1E8] hover:text-[#173F2B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                scrollToEstimate({ placement: "mobile_drawer" });
              }}
              className="w-full rounded-lg bg-[#F28C28] px-4 py-3 text-sm font-bold text-[#0C2318] hover:bg-[#DC7814] transition-colors cursor-pointer"
            >
              GET A FREE ESTIMATE
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick("mobile_drawer");
                setMobileOpen(false);
              }}
              className="w-full text-center rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#072312] hover:brightness-95 transition-all"
            >
              WHATSAPP US
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
