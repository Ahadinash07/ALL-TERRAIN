declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

type TrackingParams = Record<string, string | number | boolean | undefined>;

function pushEvent(eventName: string, params: TrackingParams = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

/** 1. Phone number clicks (does NOT fire form lead conversion). */
export function trackPhoneClick(placement: string) {
  pushEvent("phone_click", {
    event_category: "engagement",
    event_label: placement,
    phone_number: "(510) 500-2651",
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const callLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL;
  if (typeof window !== "undefined" && typeof window.gtag === "function" && adsId && callLabel) {
    window.gtag("event", "conversion", {
      send_to: `${adsId}/${callLabel}`,
      event_label: placement,
    });
  }
}

/** 2. WhatsApp button clicks. */
export function trackWhatsAppClick(placement: string) {
  pushEvent("whatsapp_click", {
    event_category: "engagement",
    event_label: placement,
  });
}

/** 3. Free estimate CTA clicks (intent click only, never counted as completed lead). */
export function trackFreeEstimateClick(placement: string, preselectedService?: string) {
  pushEvent("free_estimate_cta_click", {
    event_category: "cta_navigation",
    event_label: placement,
    service_interest: preselectedService,
  });
}

/** 4. Successful estimate form submissions (true lead conversion). */
export function trackEstimateFormSubmitted(serviceRequired: string, photoCount: number) {
  pushEvent("estimate_form_submitted", {
    event_category: "lead",
    service_required: serviceRequired,
    photo_count: photoCount,
  });

  pushEvent("generate_lead", {
    currency: "USD",
    service_required: serviceRequired,
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const formLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL;
  if (typeof window !== "undefined" && typeof window.gtag === "function" && adsId && formLabel) {
    window.gtag("event", "conversion", {
      send_to: `${adsId}/${formLabel}`,
    });
  }
}

/** 5. Emergency call clicks. */
export function trackEmergencyCallClick(placement: string) {
  pushEvent("emergency_call_click", {
    event_category: "urgent_engagement",
    event_label: placement,
    phone_number: "(510) 500-2651",
  });
  trackPhoneClick(`emergency_${placement}`);
}

/** 6. Email clicks. */
export function trackEmailClick(placement: string) {
  pushEvent("email_click", {
    event_category: "engagement",
    event_label: placement,
  });
}
