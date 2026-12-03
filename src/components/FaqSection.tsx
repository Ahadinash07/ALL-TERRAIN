"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site-data";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F4F1E8] py-16 sm:py-24 border-t border-[#E6E1D5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
              <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2
              id="faq-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B] leading-tight"
            >
              FREQUENTLY ASKED QUESTIONS ABOUT OUR TREE SERVICES
            </h2>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-[#DFD9CA] bg-white divide-y divide-[#ECE7DC] shadow-[0_10px_28px_-16px_rgba(16,45,32,0.12)]">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const btnId = `faq-button-${faq.id}`;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-[#FAF8F3] transition-colors duration-200"
                    >
                      <span className="font-heading text-base sm:text-lg font-semibold text-[#173F2B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#173F2B] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#F28C28]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#252525]/85 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
