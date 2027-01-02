"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a GA4 `generate_lead` event after a form is submitted successfully.
 * Never pass names, emails, or phone numbers: Google Analytics does not allow personal data.
 */
export const trackLead = (formName: string, details: Record<string, string> = {}) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { form_name: formName, ...details });
  }
};
