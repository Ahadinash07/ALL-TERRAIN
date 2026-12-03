"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/data/site-data";
import { trackEmergencyCallClick } from "@/lib/analytics";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
            <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
            <span>Our Services</span>
          </div>
          <h2
            id="services-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B]"
          >
            COMPLETE TREE CARE &amp; REMOVAL SERVICES
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
            From individual tree removal projects to ongoing tree maintenance, All Terrain Tree Service Inc. offers tree care solutions for residential and commercial properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const isEmergency = service.ctaType === "call";
            return (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E1D5] bg-[#FAF8F3]/45 shadow-[0_8px_28px_-14px_rgba(16,45,32,0.12)] hover:shadow-[0_20px_44px_-16px_rgba(16,45,32,0.18)] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C2318]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-6 bg-white">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#6B7280]">
                      {service.title}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#173F2B] leading-snug">
                      {service.heading}
                    </h3>
                    <div className="space-y-2.5 pt-1 text-sm sm:text-[15px] text-[#252525]/85 leading-relaxed">
                      {service.paragraphs.map((text, idx) => (
                        <p key={idx}>{text}</p>
                      ))}
                    </div>
                  </div>

                  {isEmergency ? (
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      onClick={() => trackEmergencyCallClick(`service_card_${service.id}`)}
                      aria-label={`Call Now for 24/7 Emergency Tree Service at ${BUSINESS_INFO.phoneDisplay}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-4 py-3.5 text-sm font-bold text-[#0C2318] hover:bg-[#DC7814] transition-colors duration-200"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>CALL NOW</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        scrollToEstimate({
                          placement: `service_card_${service.id}`,
                          service: service.serviceValue,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#173F2B] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#0C2318] transition-colors duration-200 cursor-pointer"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
