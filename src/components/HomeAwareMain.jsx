"use client";

import React from "react";
import { usePathname } from "next/navigation";

// The homepage drops the narrow content column so the luxury sections
// run full-bleed; other pages keep it. The pathname comes from the
// router, not from request headers in the root layout, so pages stay
// static/ISR. usePathname resolves during prerendering, so the served
// HTML already carries the right class for every route and language.
export default function HomeAwareMain({ children }) {
  const pathname = usePathname() || "/";
  const isHome = /^\/([a-z]{2})?\/?$/.test(pathname);
  return (
    <main
      className={`flex-grow w-full flex flex-col relative ${isHome ? "" : "max-w-5xl mx-auto"}`}
    >
      {children}
    </main>
  );
}
