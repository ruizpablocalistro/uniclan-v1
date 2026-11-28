"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type ConversionEventName =
  | "whatsapp_click"
  | "phone_click"
  | "maps_click"
  | "generate_lead"
  | "cta_click"
  | "service_interest_click";

export function trackConversionEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }

    if (typeof window.fbq === "function") {
      const fbEvent =
        eventName === "generate_lead"
          ? "Lead"
          : eventName === "whatsapp_click" || eventName === "phone_click"
            ? "Contact"
            : "ViewContent";
      window.fbq("track", fbEvent, {
        content_name: eventName,
        ...params,
      });
    }
  } catch {
    // Nunca interromper a navegação do usuário caso bloqueadores impeçam scripts de tracking
  }
}
