"use client";

import { useEffect } from "react";

// Analytics loads on first interaction (or when the tab is hidden), never
// during initial paint. GTM/GA4/Vercel scripts were competing with the
// hero for bandwidth and main-thread time on every page.
export default function DeferredAnalytics({ gtmId, gaId }) {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      cleanup();
      window.dataLayer = window.dataLayer || [];
      if (gtmId) {
        window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
        document.head.appendChild(s);
      }
      if (gaId) {
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(s);
        window.gtag = function gtag() { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", gaId);
      }
      if (!["localhost", "127.0.0.1"].includes(window.location.hostname)) {
        const s = document.createElement("script");
        s.defer = true;
        s.src = "/_vercel/insights/script.js";
        document.head.appendChild(s);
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
