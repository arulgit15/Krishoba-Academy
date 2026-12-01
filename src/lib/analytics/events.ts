export type AnalyticsEventName =
  | "whatsapp_cta_click"
  | "phone_click"
  | "course_view"
  | "job_view"
  | "job_official_apply_click"
  | "testimonial_video_play"
  | "external_link_click";

export type AnalyticsEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: AnalyticsEventParams
    ) => void;
  }
}

/**
 * Sends a privacy-safe GA4 event (never pass phone numbers, emails, names, or free-text PII).
 */
export function trackEvent(
  name: AnalyticsEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", name, params);
}
