
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/useTranslation";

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

  // Duplicate first image for infinite loop
  const infiniteImages = [
    ...selectedImages,
    selectedImages[0],
  ];

  // Reset slider when language changes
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

  // Automatic forward sliding
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, [locale]);

  // Seamless infinite loop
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

  return (
    <section className="relative w-full overflow-hidden bg-white">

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
                  href="/products"
                  className="block w-full cursor-pointer"
                  aria-label="Explore Mechnova Products"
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

    </section>
  );
}
