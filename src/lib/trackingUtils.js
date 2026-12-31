/**
 * Tracking Utilities for Google Ads / GA4 / GTM.
 * One event, one destination: the GTM dataLayer (GTM-5F97RSDR forwards
 * to GA4). Direct gtag is only a fallback for a build with no GTM id,
 * so an event can never be counted by both paths.
 */

/**
 * Get stored UTM params from sessionStorage
 */
function getUTMParams() {
  if (typeof window === "undefined") return {};
  try {
    const stored = sessionStorage.getItem("ulasbalik_utm");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

/**
 * Fire a tracking event to GTM dataLayer and gtag
 * @param {string} eventName - e.g. 'whatsapp_click', 'phone_click'
 * @param {Object} params - additional params like { language, page, button_location }
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;

  const utm = getUTMParams();
  const enrichedParams = {
    ...params,
    utm_source: utm.utm_source || undefined,
    utm_medium: utm.utm_medium || undefined,
    utm_campaign: utm.utm_campaign || undefined,
    utm_content: utm.utm_content || undefined,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // Queue into dataLayer even before GTM itself has loaded (it loads
  // on first interaction): GTM drains the queue on start, so an early
  // offer/dish/cart event is kept instead of dropped, and it is still
  // sent exactly once. gtag direct is used only when a GA4 tag was
  // loaded without GTM (see DeferredAnalytics).
  if (typeof window.gtag === "function" && window.__ulasGa4Direct) {
    window.gtag("event", eventName, enrichedParams);
  } else {
    window.dataLayer = window.dataLayer || [];
    // Clear any previous ecommerce object so GTM/GA4 never merges
    // stale items into this event's value.
    if (enrichedParams.ecommerce) window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: eventName,
      ...enrichedParams,
    });
  }
}

/**
 * Store UTM params from current URL into sessionStorage
 * Call this once on page load.
 */
export function captureUTMParams() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const utm = {};
    let hasUTM = false;
    for (const key of utmKeys) {
      const val = params.get(key);
      if (val) {
        utm[key] = val;
        hasUTM = true;
      }
    }
    if (hasUTM) {
      sessionStorage.setItem("ulasbalik_utm", JSON.stringify(utm));
    }
  } catch {
    // Silently fail in restricted environments
  }
}

/**
 * Append stored UTM params to a URL
 * @param {string} url - The target URL
 * @returns {string} URL with UTM params appended
 */
export function appendUTMToUrl(url) {
  if (typeof window === "undefined") return url;
  try {
    const utm = getUTMParams();
    if (!Object.keys(utm).length) return url;

    const separator = url.includes("?") ? "&" : "?";
    const utmString = Object.entries(utm)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
      .join("&");

    return utmString ? `${url}${separator}${utmString}` : url;
  } catch {
    return url;
  }
}
