"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/useTranslation";

function Faqs() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null);

  const faqs = t("home.faqs.questions");

  return (
    <section className="w-full bg-white py-5 sm:py-7 md:py-8">
      <div className="container mx-auto max-w-3xl px-3 sm:px-4">

        {/* HEADING */}
        <h2 className="mb-5 text-center text-[23px] font-bold leading-tight text-[#0072ce] sm:mb-7 sm:text-3xl md:mb-10 md:text-5xl">
          {t("home.faqs.title")}
        </h2>

        {/* FAQ LIST */}
        <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-lg border border-gray-200 bg-blue-200 text-gray-900 shadow-sm sm:rounded-xl"
            >
              <button
                className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-3 text-left transition focus:outline-none sm:gap-3 sm:px-4 sm:py-3.5 md:px-6 md:py-4"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
              >
                <span className="text-[12px] font-semibold leading-snug text-gray-900 sm:text-sm md:text-lg">
                  {faq.question}
                </span>

                <span
                  className={`ml-1 shrink-0 text-[11px] transition-transform duration-300 sm:text-xs ${
                    open === i ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              <div
                id={`faq-${i}`}
                className={`overflow-hidden bg-blue-200 px-3 text-[11px] leading-[1.5] text-gray-900 transition-all duration-300 ease-in-out sm:px-4 sm:text-xs sm:leading-5 md:px-6 md:text-base ${
                  open === i
                    ? "max-h-60 pb-3 opacity-100 sm:pb-3.5 md:pb-4"
                    : "max-h-0 pb-0 opacity-0"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Faqs;
