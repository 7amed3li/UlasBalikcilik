"use client";

import { useEffect } from "react";

// Analytics loads on first interaction (or when the tab is hidden), never
// during initial paint. GTM/GA4 scripts were competing with the hero
// for bandwidth and main-thread time on every page.
//
// Single-destination rule (no double counting):
// - GTM (GTM-5F97RSDR) is the transport. The GA4 measurement id from
//   NEXT_PUBLIC_GA4_ID is pushed to dataLayer as ga4_measurement_id
//   before gtm.js starts, so the container's GA4 tag can read it, and
//   every custom event queues into dataLayer exactly once.
// - The direct gtag.js GA4 load happens ONLY when there is no GTM id.
//   Loading both made GA4 receive page_view twice (once from gtag
//   config, once forwarded by GTM).
// - Vercel Analytics is loaded once by the <Analytics /> component in
//   RootShell; this component must not inject /_vercel/insights again.
export default function DeferredAnalytics({ gtmId, gaId }) {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      cleanup();
      window.dataLayer = window.dataLayer || [];
      if (gtmId) {
        if (gaId) window.dataLayer.push({ ga4_measurement_id: gaId });
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
        document.head.appendChild(s);
      } else if (gaId) {
        window.__ulasGa4Direct = true;
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(s);
        window.gtag = function gtag() { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", gaId);
      }
    };
    const events = ["pointerdown", "keydown", "touchstart", "scroll"];
    const onVisibility = () => {
      if (document.visibilityState === "hidden") load();
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, load));
      document.removeEventListener("visibilitychange", onVisibility);
    };
    events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
    document.addEventListener("visibilitychange", onVisibility);
    return cleanup;
  }, [gtmId, gaId]);
  return null;
}
