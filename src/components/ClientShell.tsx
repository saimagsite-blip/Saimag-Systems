"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import MobileBottomNav from "@/components/MobileBottomNav";
import Footer from "@/components/Footer";
import { persistAdParamsFromUrl } from "@/lib/tracking";

function getIsMobile(): boolean {
  if (typeof window === "undefined") return false;
  if (window.innerWidth >= 1024) return false;
  const ua = navigator.userAgent.toLowerCase();
  const isMobileUA = /mobile|android|iphone|ipad|ipod|phone|webos|opera mini|iemobile|blackberry/i.test(ua);
  const touchQuery = window.matchMedia("(pointer: coarse)");
  const hasTouch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
  const isSmallScreen = window.innerWidth < 768;
  return touchQuery.matches || hasTouch || isMobileUA || isSmallScreen;
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    setMounted(true);
    setIsMobile(getIsMobile());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const { gclid, utmSource, utmMedium, utmCampaign, utmTerm } = persistAdParamsFromUrl();

      if (gclid || utmSource?.toLowerCase().includes("google") || utmMedium?.toLowerCase() === "cpc") {
        const dedupKey = `saimag_click_logged_${gclid || utmCampaign || utmSource || "ad"}`;
        if (!sessionStorage.getItem(dedupKey)) {
          sessionStorage.setItem(dedupKey, "1");
          fetch("/api/ad-click", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            keepalive: true,
            body: JSON.stringify({
              gclid,
              utmSource,
              utmMedium,
              utmCampaign,
              utmTerm,
              landingUrl: window.location.href,
              referrer: document.referrer || "",
            }),
          }).catch(() => { });
        }
      }
    } catch {
      // Ignore storage/cookie errors in restricted browsers
    }
  }, [pathname]);

  return (
    <>
      {/* Home Page Desktop Layers */}
      {mounted && !isMobile && isHomePage && (
        <>
          {/* Layer 3: Noise Texture Overlay (Z-30) */}
          <div
            className="fixed inset-0 -z-30 pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage: "url('/bg-green.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Layer 4: Dark Vignette Overlay (Z-20) */}
          <div className="fixed inset-0 -z-20 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60" />
        </>
      )}

      {/* Inner Pages GPU-Accelerated Lightweight Ambient Background */}
      {mounted && !isHomePage && (
        <div className="fixed inset-0 -z-40 pointer-events-none bg-gradient-to-b from-[#051408] via-[#092211] to-[#051408]">
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: "url('/bg-green.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              mixBlendMode: "overlay"
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-green/10 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* Mobile Home Page Layers — overlays only (canvas provides the base background) */}
      {mounted && isMobile && isHomePage && (
        <>
          {/* Layer 3: Noise Texture Overlay (Z-30) */}
          <div
            className="fixed inset-0 -z-30 pointer-events-none opacity-[0.20]"
            style={{
              backgroundImage: "url('/bg-green.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Layer 4: Dark Vignette Overlay (Z-20) */}
          <div className="fixed inset-0 -z-20 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60" />
        </>
      )}

      {children}

      {/* Global Footer (rendered for inner pages; Home page embeds Footer inside main for unified snapping) */}
      {mounted && !isHomePage && <Footer />}

      {/* Global Disclaimer Bar */}
      <div className={`w-full text-center py-2 px-4 text-[10px] font-mono text-[var(--foreground)]/30 border-t border-[var(--foreground)]/5 bg-[var(--brand-navy)]/80 backdrop-blur-md relative z-30 ${mounted && isMobile ? "mb-16" : ""}`}>
        <span className="uppercase tracking-widest">Disclaimer:</span> Information on this website is indicative only. Actual specifications, availability, pricing, and delivery timelines may vary. Please contact us for confirmed details.
      </div>

      {mounted && isMobile && <MobileBottomNav />}
    </>
  );
}
