"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, MessageCircle, Mail, X } from "lucide-react";
import { BUSINESS_INFO, getWhatsAppUrl } from "@/data/site-data";
import {
  trackPhoneClick,
  trackWhatsAppClick,
  trackEmailClick,
} from "@/lib/analytics";

const FOOTER_NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#our-work" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-[#0C2318] text-[#D6E0D8] border-t border-white/10 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Business Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-lg border border-white/15 bg-white shrink-0">
                <Image
                  src="/images/brand-logo.webp"
                  alt="All Terrain Tree Service Inc."
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-[#D6E0D8]/80">
                  {BUSINESS_INFO.credentials} · {BUSINESS_INFO.licenseLabel}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed max-w-md">
              {BUSINESS_INFO.tagline}
            </p>

            <div className="space-y-2.5 text-sm pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackPhoneClick("footer")}
                aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#173F2B] px-4 py-2.5 font-bold text-white hover:bg-[#F28C28] hover:text-[#0C2318] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#F28C28] group-hover:text-[#0C2318] shrink-0" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>

              <div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                  className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Direct Estimate Chat</span>
                </a>
              </div>

              {BUSINESS_INFO.verifiedEmail && (
                <div>
                  <a
                    href={`mailto:${BUSINESS_INFO.verifiedEmail}`}
                    onClick={() => trackEmailClick("footer")}
                    className="inline-flex items-center gap-2 font-medium text-white hover:text-[#F28C28] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.verifiedEmail}</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-sm">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas & Availability */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              Service Areas
            </h3>
            <p className="text-sm leading-relaxed">
              Sacramento, Folsom, Roseville, Fair Oaks, Carmichael, Citrus Heights, Auburn, Grass Valley and Placerville.
            </p>
            <p className="text-sm text-[#D6E0D8]/85">
              Phone: {BUSINESS_INFO.phoneDisplay} · 24/7 Emergency Service Available
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D6E0D8]/75">
          <p>&copy; 2026 All Terrain Tree Service Inc. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <a
              href={BUSINESS_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white"
            >
              Google Reviews
            </a>
          </div>
        </div>
      </div>

      {/* Single-Page Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 sm:p-8 text-[#252525] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ECE7DC] pb-4 mb-4">
              <h3
                id="privacy-modal-title"
                className="font-heading text-xl font-bold text-[#173F2B]"
              >
                Privacy Policy — All Terrain Tree Service Inc.
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F4F1E8] hover:text-[#173F2B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-[#252525]/90">
              <p>
                All Terrain Tree Service Inc. respects your privacy. Information submitted through our Free Estimate request form (including your name, phone number, email address, property city or ZIP code, project description, and any optional project photos) is used solely to evaluate your tree care needs, schedule your estimate visit, and communicate regarding your requested service.
              </p>
              <p>
                We do not sell, rent, or trade your personal contact information to third parties.
              </p>
              <p>
                This website may use Google Analytics (GA4), Google Tag Manager, and Google Ads conversion measurement to understand aggregate traffic and improve customer enquiry experiences without altering our displayed service phone number for general visitors.
              </p>
              <p>
                For questions regarding this policy, please call {BUSINESS_INFO.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
