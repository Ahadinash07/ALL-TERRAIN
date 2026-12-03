"use client";

import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { SERVICE_AREA_CITIES } from "@/data/site-data";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function ServiceAreasSection() {
  const [selectedCity, setSelectedCity] = useState("Sacramento");

  const mapQuery = encodeURIComponent(`${selectedCity}, CA`);
  const mapEmbedUrl = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${mapQuery}!6i11`;

  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="bg-[#F4F1E8] py-16 sm:py-24 border-y border-[#E6E1D5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Embedded Interactive Google Map */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DFD9CA] bg-white shadow-[0_16px_40px_-18px_rgba(16,45,32,0.2)]">
              <div className="relative h-[360px] sm:h-[430px] w-full bg-[#E8E4DA]">
                <iframe
                  title={`Service area map for ${selectedCity}, California`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-white border-t border-[#ECE7DC] text-xs sm:text-sm">
                <span className="font-semibold text-[#173F2B] inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                  Viewing: {selectedCity}, CA
                </span>
                <span className="text-[#6B7280]">
                  Select a community to inspect coverage
                </span>
              </div>
            </div>
          </div>

          {/* Right: Cities & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
                <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
                <span>Service Areas</span>
              </div>
              <h2
                id="service-areas-heading"
                className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B] leading-tight"
              >
                PROUDLY SERVING SACRAMENTO &amp; SURROUNDING COMMUNITIES
              </h2>
              <p className="text-base text-[#252525]/90 leading-relaxed">
                All Terrain Tree Service Inc. provides tree service solutions throughout Sacramento and nearby communities.
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-[#173F2B] mb-3">
                Our service areas include:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SERVICE_AREA_CITIES.map((city) => {
                  const active = selectedCity === city.name;
                  return (
                    <button
                      key={city.name}
                      type="button"
                      onClick={() => setSelectedCity(city.name)}
                      className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-semibold border transition-all duration-200 cursor-pointer text-left ${
                        active
                          ? "bg-[#173F2B] text-white border-[#173F2B] shadow-xs"
                          : "bg-white text-[#252525] border-[#DFD9CA] hover:border-[#173F2B]"
                      }`}
                    >
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#F28C28]" : "text-[#173F2B]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{city.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 text-sm sm:text-base text-[#252525]/85">
              <p className="font-semibold text-[#173F2B]">
                Looking for professional tree removal or tree trimming in your area?
              </p>
              <p>
                Contact us to confirm service availability and arrange your FREE estimate.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  scrollToEstimate({
                    placement: "service_areas_cta",
                    city: `${selectedCity}, CA`,
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-7 py-4 text-sm sm:text-base font-bold text-[#0C2318] shadow-[0_10px_24px_-8px_rgba(242,140,40,0.45)] hover:bg-[#DC7814] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>CHECK SERVICE AVAILABILITY</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
