import { ClipboardCheck, PhoneCall, Trees, Truck } from "lucide-react";
import { TRUST_BAR_ITEMS } from "@/data/site-data";

const ICONS = {
  "free-estimates": ClipboardCheck,
  "emergency-24-7": PhoneCall,
  "pro-tree-care": Trees,
  "complete-cleanup": Truck,
} as const;

export function TrustBar() {
  return (
    <section
      aria-label="Service guarantees"
      className="bg-[#FAF8F3] border-b border-[#E6E1D5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E1D5]">
          {TRUST_BAR_ITEMS.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 py-4 sm:py-5 px-3 sm:px-6 first:pl-0"
              >
                <Icon
                  className="h-5 w-5 text-[#173F2B] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-heading text-xs sm:text-sm font-bold tracking-wide text-[#173F2B]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
