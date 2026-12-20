import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmartSplash from "@/components/SmartSplash";
import OrderFlowWrapper from "@/components/OrderFlowWrapper";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import OfferPopup from "@/components/OfferPopup";

// Server-rendered chrome. The homepage drops the narrow content column
// so the luxury sections run full-bleed; other pages keep it.
export default function SiteChrome({ children, lang = "tr", t = {}, isHome = false }) {
  return (
    <>
      <SmartSplash />
      <Header lang={lang} t={t} />
      <main className={`flex-grow w-full flex flex-col relative ${isHome ? "" : "max-w-5xl mx-auto"}`}>
        {children}
      </main>
      <Footer lang={lang} t={t} />
      <MobileStickyCTA lang={lang} />
      <OrderFlowWrapper />
      <OfferPopup lang={lang} />
    </>
  );
}
