"use client";

import { trackFreeEstimateClick } from "@/lib/analytics";
import type { ServiceOption } from "@/data/site-data";

export interface EstimatePrefillDetail {
  service?: ServiceOption;
  city?: string;
}

export const ESTIMATE_PREFILL_EVENT = "atts:prefill-estimate";

export function scrollToEstimate(options: {
  placement: string;
  service?: ServiceOption;
  city?: string;
}) {
  trackFreeEstimateClick(options.placement, options.service);

  if (typeof window !== "undefined") {
    if (options.service || options.city) {
      window.dispatchEvent(
        new CustomEvent<EstimatePrefillDetail>(ESTIMATE_PREFILL_EVENT, {
          detail: {
            service: options.service,
            city: options.city,
          },
        })
      );
    }

    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = document.getElementById("estimate-full-name");
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  }
}
