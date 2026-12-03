"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/site-data";
import { trackPhoneClick } from "@/lib/analytics";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#0C2318] text-white py-20 sm:py-24"
    >
      <Image
        src="/images/service-tree-removal.webp"
        alt="All Terrain Tree Service Inc. specialist performing tree removal"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover object-center opacity-25"
      />
      <div
        className="absolute inset-0 bg-[#0C2318]/85"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2
          id="final-cta-heading"
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
        >
          LET&rsquo;S TAKE CARE OF YOUR TREE SERVICE NEEDS!
        </h2>
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#DFE7E1] leading-relaxed">
          From tree removal and trimming to emergency tree service and complete cleanup, All Terrain Tree Service Inc. is ready to hear about your project. Contact us today and schedule your FREE estimate.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => scrollToEstimate({ placement: "final_cta" })}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-8 py-4 text-sm sm:text-base font-bold text-[#0C2318] shadow-[0_10px_24px_-8px_rgba(242,140,40,0.45)] hover:bg-[#DC7814] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span>GET A FREE ESTIMATE</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={BUSINESS_INFO.phoneHref}
            onClick={() => trackPhoneClick("final_cta")}
            aria-label={`Call Now at ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/30 bg-white/8 px-8 py-4 text-sm sm:text-base font-bold text-white hover:bg-white hover:text-[#0C2318] hover:-translate-y-0.5 transition-all duration-200"
          >
            <Phone className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>
    </section>
  );
}
