"use client";

import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { useTranslation } from "@/lib/useTranslation";
import { useState } from "react";

const GALLERY_ITEMS = [
  { src: "/gallery1.webp", captionKey: "caption1" },
  { src: "/gallery2.webp", captionKey: "caption2" },
  { src: "/gallery3.webp", captionKey: "caption3" },
  { src: "/gallery4.webp", captionKey: "caption4" },
  { src: "/gallery5.webp", captionKey: "caption5" },
  { src: "/gallery6.webp", captionKey: "caption6" },
  { src: "/gallery7.webp", captionKey: "caption7" },
  { src: "/gallery8.webp", captionKey: "caption8" },
  { src: "/mechnova/banner/Agroindustrial.webp", captionKey: "caption9" },
  { src: "/gallery/26mar-1.webp", captionKey: "Petrol Power Weeders in India" },
  { src: "/gallery/26mar-2.webp", captionKey: "power weeder brand in India," },
  { src: "/gallery/26mar-3.webp", captionKey: "Mechnova Power Weeder" },
];

function GalleryClient() {
  const { t } = useTranslation();
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <header>
        <Header />
      </header>

      <main className="min-h-screen bg-gradient-to-br from-[#E6F2FB] to-[#cbe7ff]">
        <div className="block h-14 sm:h-16 md:h-16" aria-hidden="true" />

        <section className="container mx-auto px-3 sm:px-4 py-5 sm:py-7 md:py-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0072ce] text-center mb-1.5 sm:mb-2">
            {t("gallery.title")}
          </h1>

          <p className="text-center text-gray-700 text-xs sm:text-sm md:text-base max-w-xl mx-auto mb-5 sm:mb-7 md:mb-8 leading-relaxed">
            {t("gallery.subtitle")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-7xl mx-auto">
            {GALLERY_ITEMS.map((item, index) => (
              <div key={index} className="flex flex-col min-w-0">
                <button
                  type="button"
                  className="relative h-52 sm:h-56 md:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition focus:outline-none focus:ring-2 focus:ring-[#0072ce] bg-gray-100"
                  onClick={() => setLightbox(index)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={t(`gallery.${item.captionKey}`)}
                    className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition duration-300"
                  />
                </button>

                <p className="hidden text-center font-semibold text-gray-800 mt-2 text-sm">
                  {t(`gallery.${item.captionKey}`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setLightbox(null)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Escape" && setLightbox(null)}
            aria-label="Close"
          >
            <button
              type="button"
              className="absolute top-3 right-4 sm:top-4 sm:right-5 text-white text-2xl sm:text-3xl hover:opacity-80 z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div
              className="relative max-w-4xl max-h-[88vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GALLERY_ITEMS[lightbox].src}
                alt={t(`gallery.${GALLERY_ITEMS[lightbox].captionKey}`)}
                className="object-contain max-h-[82vh] sm:max-h-[85vh] w-auto mx-auto rounded-lg"
              />

              <p className="text-center text-white mt-2 text-xs sm:text-sm md:text-base">
                {t(`gallery.${GALLERY_ITEMS[lightbox].captionKey}`)}
              </p>
            </div>
          </div>
        )}
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default GalleryClient;
