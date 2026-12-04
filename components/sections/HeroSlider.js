
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/useTranslation";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EnglishImages = [
  "/mechnova/banner/english-website-banner1.webp",
  "/mechnova/banner/english-website-banner2.webp",
  "/mechnova/banner/english-website-banner3.webp",
  "/mechnova/banner/english-website-banner4.webp",
];

const HindiImages = [
  "/mechnova/banner/hindi-website-banner1.webp",
  "/mechnova/banner/hindi-website-banner2.webp",
  "/mechnova/banner/hindi-website-banner3.webp",
  "/mechnova/banner/hindi-website-banner4.webp",
];

const DefaultImages = [
  "/mechnova/banner/website-banner1.webp",
  "/mechnova/banner/website-banner2.webp",
  "/mechnova/banner/website-banner3.webp",
  "/mechnova/banner/website-banner4.webp",
];

export default function HeroSlider() {
  const { locale } = useTranslation();

  const selectedImages =
    locale === "en"
      ? EnglishImages
      : locale === "hi"
      ? HindiImages
      : DefaultImages;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const infiniteImages = [
    ...selectedImages,
    selectedImages[0],
  ];

  // Reset slider on language change
  useEffect(() => {
    setTransitionEnabled(false);
    setCurrentIndex(0);

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [locale]);

  // Automatic sliding
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, [locale]);

  // Infinite loop handling
  const handleTransitionEnd = () => {
    if (currentIndex === selectedImages.length) {
      setTransitionEnabled(false);
      setCurrentIndex(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }
  };

  // Next slide
  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= selectedImages.length ? 0 : prev + 1
    );
  };

  // Previous slide
  const prevSlide = () => {
    if (currentIndex === 0) {
      setTransitionEnabled(false);
      setCurrentIndex(selectedImages.length);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setCurrentIndex(selectedImages.length - 1);
        });
      });
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Direct dot navigation
  const goToSlide = (index) => {
    setCurrentIndex(index);
    setTransitionEnabled(true);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white group">

      {/* SLIDER */}
      <div
        className="flex w-full"
        onTransitionEnd={handleTransitionEnd}
        style={{
          transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
          transition: transitionEnabled
            ? "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
        }}
      >
        {infiniteImages.map((src, index) => {
          const image = (
            <img
              src={src}
              alt={`Mechnova Banner ${
                (index % selectedImages.length) + 1
              }`}
              className="block h-auto w-full object-contain"
              draggable="false"
              loading={index === 0 ? "eager" : "lazy"}
            />
          );

          return (
            <div
              key={`${locale}-${index}`}
              className="relative w-full min-w-full shrink-0"
            >
           {/* ONLY SECOND BANNER IS CLICKABLE */}
            {index === 1 ? (
              <Link
                href="https://www.mechnovamachines.in/products/power-weeder"
                className="block w-full cursor-pointer"
                aria-label="Explore Mechnova Power Weeder"
              >
                {image}
              </Link>
            ) : (
              image
            )}
          
            </div>
          );
        })}
      </div>

      {/* PREVIOUS BUTTON */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous banner"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-md border border-white/70 shadow-lg flex items-center justify-center text-[#0072ce] hover:bg-[#0072ce] hover:text-white transition-all duration-300 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* NEXT BUTTON */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next banner"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-md border border-white/70 shadow-lg flex items-center justify-center text-[#0072ce] hover:bg-[#0072ce] hover:text-white transition-all duration-300 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* PAGINATION DOTS */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {selectedImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to banner ${index + 1}`}
            aria-current={currentIndex === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "w-7 bg-[#0072ce]"
                : "w-2 bg-gray-400/80 hover:bg-[#0072ce]"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
