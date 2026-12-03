"use client";

import { AlertTriangle, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/site-data";
import { trackEmergencyCallClick } from "@/lib/analytics";

export function EmergencyBanner() {
  return (
    <section
      aria-labelledby="emergency-heading"
      className="bg-[#173F2B] text-white border-b border-[#0C2318]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F28C28] text-[#0C2318] mt-0.5 shadow-sm">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2
                id="emergency-heading"
                className="font-heading text-2xl sm:text-3xl font-bold text-white"
              >
                NEED EMERGENCY TREE SERVICE?
              </h2>
              <p className="text-sm sm:text-base text-[#DFE7E1] leading-relaxed">
                Fallen trees, storm damage and hazardous branches can create unexpected problems for your property. When you need emergency tree service assistance, contact All Terrain Tree Service Inc. We offer 24/7 emergency service availability.
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            onClick={() => trackEmergencyCallClick("emergency_banner")}
            aria-label={`Call Now for 24/7 Emergency Tree Service at ${BUSINESS_INFO.phoneDisplay}`}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#F28C28] px-8 py-4 text-sm sm:text-base font-bold text-[#0C2318] shadow-[0_10px_24px_-8px_rgba(242,140,40,0.5)] hover:bg-[#DC7814] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>
        </div>
      </div>
    </section>
  );
}
