import {
  ClipboardList,
  Trees,
  Clock,
  Sparkles,
  Building2,
  Award,
} from "lucide-react";
import { WHY_CHOOSE_BENEFITS } from "@/data/site-data";

const ICON_MAP = {
  clipboard: ClipboardList,
  trees: Trees,
  clock: Clock,
  sparkles: Sparkles,
  building: Building2,
  award: Award,
} as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="bg-[#F4F1E8] py-16 sm:py-24 border-y border-[#E6E1D5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
            <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
            <span>Why Choose Us</span>
          </div>
          <h2
            id="why-choose-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B]"
          >
            WHY CHOOSE ALL TERRAIN TREE SERVICE INC.?
          </h2>
          <p className="text-base sm:text-lg text-[#252525]/80 leading-relaxed">
            When choosing a tree service company, you want a team that understands your needs and takes your property seriously.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon];
            return (
              <div
                key={benefit.id}
                className="rounded-2xl bg-white p-7 border border-[#E6E1D5] shadow-[0_8px_24px_-14px_rgba(16,45,32,0.1)] hover:border-[#173F2B]/35 hover:shadow-[0_16px_32px_-16px_rgba(16,45,32,0.18)] transition-all duration-300"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF8F3] border border-[#E6E1D5] text-[#173F2B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#173F2B] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
