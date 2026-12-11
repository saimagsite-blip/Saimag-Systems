export function getCookieValue(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";
}

export function persistAdParamsFromUrl(): {
  gclid: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
} {
  if (typeof window === "undefined") {
    return { gclid: "", utmSource: "", utmMedium: "", utmCampaign: "", utmTerm: "" };
  }

  const params = new URLSearchParams(window.location.search);
  const gclid = params.get("gclid") || params.get("gbraid") || params.get("wbraid") || "";
  const utmSource = params.get("utm_source") || "";
  const utmMedium = params.get("utm_medium") || "";
  const utmCampaign = params.get("utm_campaign") || "";
  const utmTerm = params.get("utm_term") || "";

  try {
    if (gclid) {
      localStorage.setItem("saimag_gclid", gclid);
      document.cookie = `saimag_gclid=${encodeURIComponent(gclid)}; path=/; max-age=${60 * 60 * 24 * 90}; SameSite=Lax`;
    }
    if (utmSource) localStorage.setItem("saimag_utm_source", utmSource);
    if (utmMedium) localStorage.setItem("saimag_utm_medium", utmMedium);
    if (utmCampaign) localStorage.setItem("saimag_utm_campaign", utmCampaign);
  } catch {
    // Ignore storage/cookie errors in restricted browsers
  }

  return { gclid, utmSource, utmMedium, utmCampaign, utmTerm };
}

export function resolveZcGadValue(urlGclid?: string | null): string {
  if (typeof window === "undefined") return "";
  const elem = document.getElementById("zc_gad") as HTMLInputElement | null;
  if (elem?.value) return elem.value;

  const zohoCookie = getCookieValue("zc_gad");
  if (zohoCookie) return zohoCookie;

  if (urlGclid) return urlGclid;

  const fallbackCookie = getCookieValue("saimag_gclid");
  if (fallbackCookie) return fallbackCookie;

  try {
    return localStorage.getItem("saimag_gclid") || "";
  } catch {
    return "";
  }
}

export function trackWhatsAppClick(source: string): void {
  if (typeof window === "undefined") return;

  const zcGad = resolveZcGadValue();
  let utmSource = "";
  let utmMedium = "";
  let utmCampaign = "";

  try {
    utmSource = localStorage.getItem("saimag_utm_source") || "";
    utmMedium = localStorage.getItem("saimag_utm_medium") || "";
    utmCampaign = localStorage.getItem("saimag_utm_campaign") || "";
  } catch {
    // Ignore storage errors
  }

  const payload = JSON.stringify({
    source,
    pageUrl: window.location.href,
    referrer: document.referrer || "",
    zc_gad: zcGad,
    utmSource,
    utmMedium,
    utmCampaign,
  });

  try {
    const win = window as Window & { gtag?: (...args: unknown[]) => void };
    win.gtag?.("event", "whatsapp_click", {
      event_category: "engagement",
      event_label: source,
    });
  } catch {
    // Ignore gtag errors
  }

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/whatsapp-click", blob)) {
        return;
      }
    }
  } catch {
    // Fallback to fetch
  }

  fetch("/api/whatsapp-click", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: payload,
  }).catch(() => {});
}
