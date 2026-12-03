"use client";

import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/site-data";
import { trackPhoneClick } from "@/lib/analytics";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#0C2318] via-[#102D20] to-[#173F2B] text-white"
    >
      {/* Subtle ambient canopy depth without distracting noise */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#245C3F]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Aligned flush with Header Logo */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F28C28]">
              <span className="h-[2px] w-6 bg-[#F28C28]" aria-hidden="true" />
              <span>Sacramento, CA · {BUSINESS_INFO.licenseLabel}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.13] tracking-tight text-white">
              PROFESSIONAL TREE REMOVAL &amp; TREE TRIMMING IN SACRAMENTO, CA
            </h1>

            <div className="space-y-3.5 text-base sm:text-[17px] leading-relaxed text-[#DFE7E1] max-w-xl">
              <p className="font-semibold text-white">
                Looking for reliable tree service in Sacramento and surrounding communities?
              </p>
              <p>
                All Terrain Tree Service Inc. provides professional tree removal, tree trimming, pruning and complete tree debris cleanup for residential and commercial properties.
              </p>
              <p>
                Whether you need to remove an unwanted tree, maintain overgrown branches or deal with storm-related tree damage, our team is ready to help. Contact us today and schedule your FREE tree service estimate.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToEstimate({ placement: "hero_primary" })}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-7 py-4 text-sm sm:text-base font-bold text-[#0C2318] shadow-[0_12px_28px_-8px_rgba(242,140,40,0.55)] hover:bg-[#DC7814] hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                <span>GET A FREE ESTIMATE</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => trackPhoneClick("hero_secondary")}
                aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/30 bg-white/8 px-7 py-4 text-sm sm:text-base font-bold text-white backdrop-blur-xs hover:bg-white hover:text-[#0C2318] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Phone className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
            </div>
          </div>

          {/* Right Column — Crisp Framed Field Photograph (Balanced & Clean) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C2318] shadow-[0_28px_64px_-16px_rgba(0,0,0,0.55)] aspect-[4/3.4] sm:aspect-[16/11] lg:aspect-[4/3.6]">
              <Image
                src="/images/hero-climber-spar.webp"
                alt="All Terrain Tree Service Inc. specialist dismantling a tall tree spar near a residential roof in Sacramento, CA"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-[center_28%] contrast-[1.03] saturate-[0.94]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0C2318]/55 via-transparent to-[#0C2318]/15"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
