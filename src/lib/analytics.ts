"use client";

type GtagFn = (
  command: "event",
  eventName: string,
  params?: Record<string, string | number | boolean>
) => void;

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const w = window as Window & { gtag?: GtagFn };
  w.gtag?.("event", eventName, {
    page_path: window.location.pathname,
    ...params,
  });
}
