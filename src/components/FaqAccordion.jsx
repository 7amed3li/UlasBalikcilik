"use client";

import React, { useId, useState } from "react";

/**
 * Site-wide FAQ accordion.
 * items: [{ q, a }] already localized by the caller.
 * First item open by default, one open at a time, native button
 * so Enter/Space and focus work from the keyboard, RTL safe
 * because layout uses flex + logical text alignment only.
 */
export default function FaqAccordion({ items = [], defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");

  if (!items.length) return null;

  return (
    <div className="mt-6 space-y-3">
      {items.map((item, i) => {
        const open = openIndex === i;
        const buttonId = `faq-${baseId}-btn-${i}`;
        const panelId = `faq-${baseId}-panel-${i}`;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors duration-300 ${
              open ? "border-[#0C96DF]/50" : "border-[#D6EBF5]"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0C96DF] sm:px-6 sm:py-5"
              >
                <span className="text-base font-bold leading-7 text-[#082A3A] sm:text-lg sm:leading-8">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    open
                      ? "rotate-180 bg-[#0C96DF] text-white"
                      : "bg-[#EAF5FB] text-[#0C96DF]"
                  }`}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              inert={!open}
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-[#EEF6FA] px-5 pb-5 pt-4 text-[15px] leading-8 text-[#33505F] sm:px-6 sm:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
