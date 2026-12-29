import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmartSplash from "@/components/SmartSplash";
import OrderFlowWrapper from "@/components/OrderFlowWrapper";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import OfferPopup from "@/components/OfferPopup";
import HomeAwareMain from "@/components/HomeAwareMain";

// Server-rendered chrome. HomeAwareMain drops the narrow content
// column on the homepage so the luxury sections run full-bleed.
export default function SiteChrome({ children, lang = "tr", t = {} }) {
  return (
    <>
      <SmartSplash />
      <Header lang={lang} t={t} />
      <HomeAwareMain>{children}</HomeAwareMain>
      <Footer lang={lang} t={t} />
      <MobileStickyCTA lang={lang} />
      <OrderFlowWrapper />
      <OfferPopup lang={lang} />
    </>
  );
}
