"use client";

import React, { useState } from "react";
import Header from "@/components/layouts/header";
import Footer from "@/components/layouts/footer";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Images,
  X,
  ZoomIn,
} from "lucide-react";

export const fairCategories = [
  {
    name: "Argentina Fair",
    slug: "argentina-fair",
    location: "Argentina",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair1.webp",
    imageCount: 6,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Argentina-fair6.webp",
    ],
  },
  {
    name: "Colombia Fair",
    slug: "colombia-fair",
    location: "Colombia",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair1.webp",
    imageCount: 11,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair6.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair7.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair8.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair9.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair10.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/columbia-fair11.webp",
    ],
  },
  {
    name: "Dominican Republic Fair",
    slug: "dominican-republic",
    location: "Dominican Republic",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Dominican-Republic-fair1.webp",
    imageCount: 2,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/Dominican-Republic-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Dominican-Republic-fair2.webp",
    ],
  },
  {
    name: "Rudrapur Fair",
    slug: "rudrapur-fair",
    location: "India",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/india-fair1.webp",
    imageCount: 10,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair6.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair7.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair8.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair9.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair10.webp",
    ],
  },
  {
    name: "Coimbatore Fair",
    slug: "coimbatore-fair",
    location: "Coimbatore, India",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider1.webp",
    imageCount: 6,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider7.webp",
    ],
  },
  {
    name: "Guadalajara Mexico Fair",
    slug: "guadalajara-mexico-fair",
    location: "Guadalajara, Mexico",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Guadalajara-Mexico-fair1.webp",
    imageCount: 2,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/Guadalajara-Mexico-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Guadalajara-Mexico-fair2.webp",
    ],
  },
  {
    name: "Mexico Guanajuato Fair",
    slug: "mexico-guanajuato-fair",
    location: "Guanajuato, Mexico",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair1.webp",
    imageCount: 5,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Guanajuato-fair5.webp",
    ],
  },
  {
    name: "Nicaragua Fair",
    slug: "nicaragua-fair",
    location: "Nicaragua",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider1.webp",
    imageCount: 9,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider6.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider7.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider8.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-slider9.webp",
    ],
  },
  {
    name: "Pantnagar Fair",
    slug: "pantnagar-fair",
    location: "Pantnagar, India",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider1.webp",
    imageCount: 6,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider6.webp",
    ],
  },
  {
    name: "Peru Fair",
    slug: "peru-fair",
    location: "Peru",
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair1.webp",
    imageCount: 11,
    images: [
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair1.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair2.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair3.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair4.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair5.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair6.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair7.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair8.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair9.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair10.webp",
      "https://bonhoeffermachines.com/en/public/events/webp/Peru-Fair11.webp",
    ],
  },
  {
    name: "Odisha Fair 2026",
    slug: "odisha-fair-2026",
    location: "Odisha, India",
    coverImage: "/events/odisha-fair/1.webp",
    imageCount: 3,
    images: [
      "/events/odisha-fair/1.webp",
      "/events/odisha-fair/2.webp",
      "/events/odisha-fair/4.webp",
      "/events/odisha-fair/5.webp",
    ],
  },
  {
    name: "Assam Warehouse Opening & Dealer Meet",
    slug: "assam-warehouse-opening",
    location: "Assam, India",
    coverImage: "/events/assam-warehouse/1.webp",
    imageCount: 3,
    images: [
      "/events/assam-warehouse/1.webp",
      "/events/assam-warehouse/2.webp",
      "/events/assam-warehouse/3.webp",
      "/events/assam-warehouse/4.webp",
    ],
  },
  {
    name: "Odisha Warehouse Opening & Dealer Meet",
    slug: "odisha-warehouse-opening",
    location: "Odisha, India",
    coverImage: "/events/odisha-warehouse/1.webp",
    imageCount: 3,
    images: [
      "/events/odisha-warehouse/1.webp",
      "/events/odisha-warehouse/2.webp",
      "/events/odisha-warehouse/3.webp",
      "/events/odisha-warehouse/4.webp",
    ],
  },
];

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061e35]/95 px-3 py-5 backdrop-blur-md sm:px-6 sm:py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute right-3 top-3 z-[110] flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#36B5F5] sm:right-5 sm:top-5 sm:h-10 sm:w-10 lg:h-11 lg:w-11"
        >
          <X size={20} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 z-[110] flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#0072ce] text-white shadow-lg transition hover:bg-[#36B5F5] sm:left-4 sm:h-10 sm:w-10 lg:left-5 lg:h-12 lg:w-12"
        >
          <ArrowLeft size={19} />
        </button>

        <motion.div
          className="flex max-h-[82vh] w-full max-w-6xl items-center justify-center"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[currentIndex]}
            alt={`Gallery image ${currentIndex + 1}`}
            className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl sm:rounded-xl"
          />
        </motion.div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
          className="absolute right-2 top-1/2 z-[110] flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#0072ce] text-white shadow-lg transition hover:bg-[#36B5F5] sm:right-4 sm:h-10 sm:w-10 lg:right-5 lg:h-12 lg:w-12"
        >
          <ArrowRight size={19} />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md sm:bottom-5 sm:px-4 sm:py-2 sm:text-xs lg:text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default function FairGallery({ params }) {
  const router = useRouter();
  const { slug } = React.use(params);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const fair = fairCategories.find((item) => item.slug === slug);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = () => {
    setLightboxIndex((prev) =>
      prev === fair.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? fair.images.length - 1 : prev - 1
    );
  };

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-gradient-to-b from-[#eaf6ff] via-white to-[#f3f9ff]">
        <div className="h-14 sm:h-16 lg:h-20" aria-hidden="true" />

        {!fair ? (
          <section className="flex min-h-[60vh] items-center justify-center px-3">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[#e2f3ff] text-[#0072ce] sm:h-16 sm:w-16">
                <Images size={28} />
              </div>

              <h1 className="text-xl font-extrabold text-[#10243D] sm:text-3xl lg:text-4xl">
                Gallery Not Found
              </h1>

              <p className="mt-1.5 text-[10px] text-gray-600 sm:text-xs lg:text-sm">
                The event gallery you are looking for is unavailable.
              </p>

              <button
                type="button"
                onClick={() => router.push("/events")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0072ce] px-4 py-2 text-[10px] font-bold text-white shadow-md transition hover:bg-[#005da9] sm:px-5 sm:py-2.5 sm:text-xs lg:text-sm"
              >
                <ArrowLeft size={15} />
                Back to Events
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* GALLERY HEADER */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#07539a] via-[#0072ce] to-[#36B5F5]">
              <div className="absolute -right-16 -top-24 h-56 w-56 rounded-full border-[24px] border-white/10 sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
              <div className="absolute -bottom-24 left-[15%] h-44 w-44 rounded-full bg-white/10 blur-3xl sm:h-52 sm:w-52" />

              <div className="relative mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-7 md:px-8 md:py-9 lg:py-10">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <button
                    type="button"
                    onClick={() => router.push("/events")}
                    className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[9px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[#0072ce] sm:mb-4 sm:px-4 sm:py-2 sm:text-xs lg:mb-5 lg:text-sm"
                  >
                    <ArrowLeft size={14} />
                    Back to Events
                  </button>

                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white sm:px-3 sm:text-[10px] lg:text-xs">
                        <Images size={12} />
                        Mechnova Event Gallery
                      </span>

                      <h1 className="mt-2 text-2xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                        {fair.name}
                      </h1>

                      <p className="mt-1.5 flex items-center gap-1.5 text-[10px] font-medium text-white/90 sm:text-xs lg:text-base">
                        <MapPin size={14} />
                        {fair.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 self-start rounded-lg border border-white/20 bg-white/15 px-3 py-2 backdrop-blur-md md:self-auto sm:px-4 sm:py-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0072ce] sm:h-10 sm:w-10">
                        <Images size={18} />
                      </div>
                      <div>
                        <p className="text-lg font-extrabold leading-none text-white sm:text-xl lg:text-2xl">
                          {fair.images.length}
                        </p>
                        <p className="mt-1 text-[9px] text-white/85 sm:text-xs lg:text-sm">
                          Gallery Photos
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="h-1 w-full bg-gradient-to-r from-white/30 via-white to-[#36B5F5]" />
            </section>

            {/* GALLERY INTRO */}
            <section className="mx-auto max-w-7xl px-3 pb-3 pt-5 sm:px-6 sm:pb-4 sm:pt-7 md:px-8 lg:pt-8">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#0072ce] sm:text-[10px] lg:text-xs">
                    Event Memories
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-[#10243D] sm:text-2xl md:text-3xl lg:text-4xl">
                    Explore the Gallery
                  </h2>
                  <p className="mt-0.5 text-[9px] text-gray-500 sm:text-xs lg:text-sm">
                    Click on any photograph to view it in full size.
                  </p>
                </div>

                <div className="hidden items-center gap-1.5 rounded-full bg-[#e7f4ff] px-3 py-1.5 text-[10px] font-semibold text-[#0072ce] sm:flex lg:px-4 lg:py-2 lg:text-sm">
                  <ZoomIn size={15} />
                  View Photos
                </div>
              </div>
            </section>

            {/* IMAGE GRID */}
            <section className="mx-auto max-w-7xl px-3 pb-6 sm:px-6 sm:pb-8 md:px-8 lg:pb-10">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 md:gap-4 lg:grid-cols-3 lg:gap-5">
                {fair.images.map((image, index) => (
                  <motion.button
                    key={`${fair.slug}-${index}`}
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="group relative overflow-hidden rounded-lg border border-[#dcecf8] bg-white text-left shadow-[0_3px_12px_rgba(0,114,206,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,114,206,0.15)] focus:outline-none focus:ring-2 focus:ring-[#0072ce] sm:rounded-xl lg:rounded-2xl"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.035, 0.25),
                    }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#eaf6ff]">
                      <img
                        src={image}
                        alt={`${fair.name} - Photo ${index + 1}`}
                        loading={index < 3 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-[#0072ce]/0 transition-all duration-300 group-hover:bg-[#07345c]/35">
                        <span className="flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white text-[#0072ce] opacity-0 shadow-xl transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 sm:h-11 sm:w-11">
                          <ZoomIn size={20} />
                        </span>
                      </div>

                      <span className="absolute right-2 top-2 rounded-full border border-white/30 bg-[#10243D]/65 px-2.5 py-1 text-[9px] font-bold text-white backdrop-blur-sm sm:right-3 sm:top-3 sm:text-[10px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between px-2.5 py-2 sm:px-3 sm:py-2.5 lg:px-4 lg:py-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-[#10243D] sm:text-xs lg:text-base">
                          Event Photograph
                        </p>
                        <p className="mt-0.5 truncate text-[8px] text-gray-500 sm:text-[10px] lg:text-xs">
                          {fair.name}
                        </p>
                      </div>

                      <span className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8f5ff] text-[#0072ce] transition-all group-hover:bg-[#0072ce] group-hover:text-white sm:h-8 sm:w-8">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>

                    <div className="h-[3px] w-full bg-gradient-to-r from-[#0072ce] via-[#36B5F5] to-[#b7e7ff]" />
                  </motion.button>
                ))}
              </div>
            </section>

            {/* BOTTOM CTA */}
            <section className="mx-auto max-w-7xl px-3 pb-6 sm:px-6 sm:pb-8 md:px-8 lg:pb-10">
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#07539a] to-[#36B5F5] px-4 py-4 sm:rounded-xl sm:px-6 sm:py-5 lg:rounded-2xl lg:px-8 lg:py-6">
                <div className="absolute -right-10 -top-16 h-36 w-36 rounded-full border-[20px] border-white/10" />

                <div className="relative flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                  <div>
                    <h2 className="text-base font-extrabold text-white sm:text-xl lg:text-2xl">
                      Explore More Mechnova Events
                    </h2>
                    <p className="mt-0.5 text-[9px] text-white/90 sm:text-xs lg:text-sm">
                      Discover more exhibitions, dealer meets and experiences.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => router.push("/events")}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-[#0072ce] shadow-md transition hover:-translate-y-1 hover:bg-[#10243D] hover:text-white sm:px-5 sm:py-2.5 sm:text-xs lg:px-6 lg:py-3 lg:text-sm"
                  >
                    All Events
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* LIGHTBOX */}
        {fair && lightboxIndex !== null && (
          <Lightbox
            images={fair.images}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onNext={nextImage}
            onPrev={prevImage}
          />
        )}
      </main>

      <Footer />
    </>
  );
}
