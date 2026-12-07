"use client";

import Header from "@/components/layouts/header";
import Footer from "@/components/layouts/footer";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Images,
  MapPin,
  Sparkles,
} from "lucide-react";

// Original event data
const fairCategories = [
  {
    name: "Odisha Fair 2026",
    slug: "odisha-fair-2026",
    location: "Odisha, India",
    coverImage: "/events/odisha-fair/1.webp",
    imageCount: 4,
    images: [
      "/events/odisha-fair/1.webp",
      "/events/odisha-fair/2.webp",
      "/events/odisha-fair/4.webp",
      "/events/odisha-fair/5.webp",
      "/events/odisha-fair/6.webp",
      "/events/odisha-fair/7.webp",
      "/events/odisha-fair/8.webp",
      "/events/odisha-fair/9.webp",
      "/events/odisha-fair/10.webp",
      "/events/odisha-fair/11.webp",
      "/events/odisha-fair/12.webp",
      "/events/odisha-fair/13.webp",
      "/events/odisha-fair/14.webp",
    ],
  },
  {
    name: "Assam Dealer Meet",
    slug: "assam-warehouse-opening",
    location: "Assam, India",
    coverImage: "/events/assam-warehouse/1.webp",
    imageCount: 4,
    images: [
      "/events/assam-warehouse/1.webp",
      "/events/assam-warehouse/2.webp",
      "/events/assam-warehouse/4.webp",
      "/events/assam-warehouse/5.webp",
      "/events/assam-warehouse/6.webp",
      "/events/assam-warehouse/7.webp",
    ],
  },
  {
    name: "Odisha Dealer Meet",
    slug: "odisha-warehouse-opening",
    location: "Odisha, India",
    coverImage: "/events/odisha-warehouse/1.webp",
    imageCount: 4,
    images: [
      "/events/odisha-warehouse/1.webp",
      "/events/odisha-warehouse/2.webp",
      "/events/odisha-warehouse/4.webp",
      "/events/odisha-warehouse/5.webp",
      "/events/odisha-warehouse/6.webp",
      "/events/odisha-warehouse/7.webp",
    ],
  },
  {
    name: "Rudrapur Fair",
    slug: "rudrapur-fair",
    location: "Rudrapur, India",
    coverImage:
      "https://bonhoeffermachines.com/en/public/events/webp/india-fair1.webp",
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
    coverImage:
      "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-slider1.webp",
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
    name: "Pantnagar Fair",
    slug: "pantnagar-fair",
    location: "Pantnagar, India",
    coverImage:
      "https://bonhoeffermachines.com/en/public/events/webp/pantnagar-slider1.webp",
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
];

export default function EventsPage() {
  const router = useRouter();

  const openGallery = (slug) => {
    router.push(`/events/gallery/${slug}`);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white">
        {/* Header Spacing */}
        <div className="h-12 sm:h-14 lg:h-16" aria-hidden="true" />

        {/* HERO BANNER */}
        <section className="relative w-full overflow-hidden">
          <div className="relative h-[230px] w-full bg-[#07396b] sm:h-[310px] md:h-[370px] lg:h-[420px] xl:h-[450px]">
            <img
              src="https://bonhoeffermachines.com/en/public/images/event-banner-india.webp"
              alt="Mechnova Events and Exhibitions"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#061e3c]/90 via-[#063d70]/65 to-[#0072ce]/15" />

            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border-[30px] border-white/10 sm:h-80 sm:w-80" />
            <div className="absolute -bottom-28 right-[20%] h-56 w-56 rounded-full bg-[#36B5F5]/20 blur-3xl" />

            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-8 md:px-12 lg:px-16">
              <motion.div
                className="max-w-3xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-[11px] lg:text-xs">
                  <Sparkles size={13} />
                  Discover Mechnova
                </span>

                <h1 className="mt-2.5 text-[27px] font-extrabold leading-[1.1] text-white sm:mt-3 sm:text-4xl md:text-5xl lg:mt-4 lg:text-6xl xl:text-7xl">
                  Events &
                  <span className="block text-[#66ceff]">
                    Exhibitions
                  </span>
                </h1>

                <p className="mt-2.5 max-w-2xl text-[10px] leading-[1.6] text-white/90 sm:mt-3 sm:text-xs sm:leading-5 md:text-sm md:leading-6 lg:mt-4 lg:text-base lg:leading-7">
                  Explore memorable moments from Mechnova exhibitions,
                  dealer meets, machinery showcases and industry events.
                  Discover our journey and the people behind our growth.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("events-list")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-[#0072ce] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#36B5F5] hover:text-white sm:mt-4 sm:px-5 sm:py-2.5 sm:text-xs lg:mt-5 lg:px-7 lg:py-3 lg:text-sm"
                >
                  Explore Events
                  <ArrowUpRight size={16} />
                </button>
              </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#0072ce] via-[#36B5F5] to-white" />
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="relative bg-gradient-to-b from-[#eff8ff] to-white px-3 pb-5 pt-6 sm:px-6 sm:pb-7 sm:pt-8 md:pb-9 md:pt-10 lg:pb-10 lg:pt-12">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0072ce]/15 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#0072ce] shadow-sm sm:px-4 sm:py-1.5 sm:text-[10px] lg:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36B5F5]" />
              Our Events & Experiences
            </span>

            <h2 className="mt-2.5 text-xl font-extrabold leading-tight text-[#10243D] sm:mt-3 sm:text-2xl md:text-3xl lg:mt-3 lg:text-4xl xl:text-5xl">
              Moments That
              <span className="text-[#0072ce]"> Inspire Us</span>
            </h2>

            <div className="mx-auto my-2.5 flex items-center justify-center gap-2 sm:my-3">
              <span className="h-[2px] w-8 rounded-full bg-[#36B5F5] sm:w-10" />
              <span className="h-2 w-2 rounded-full bg-[#0072ce]" />
              <span className="h-[2px] w-8 rounded-full bg-[#36B5F5] sm:w-10" />
            </div>

            <p className="mx-auto max-w-3xl text-[10px] leading-[1.6] text-gray-600 sm:text-xs sm:leading-5 md:text-sm md:leading-6 lg:text-base lg:leading-7">
              From exhibitions to dealer gatherings, every event represents
              our commitment to agricultural innovation, strong partnerships
              and building a better future.
            </p>
          </motion.div>
        </section>

        {/* EVENTS GRID */}
        <section
          id="events-list"
          className="mx-auto max-w-7xl scroll-mt-20 px-3 pb-8 sm:px-6 sm:pb-10 md:px-8 md:pb-12 lg:pb-14"
        >
          {/* Section Heading */}
          <div className="mb-4 flex items-center justify-between sm:mb-5 lg:mb-6">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#0072ce] sm:text-[10px] lg:text-xs">
                Explore Our Journey
              </span>

              <h3 className="mt-0.5 text-lg font-extrabold text-[#10243D] sm:text-xl md:text-2xl lg:text-3xl">
                Event Highlights
              </h3>

              <p className="mt-0.5 text-[9px] text-gray-500 sm:text-[10px] md:text-xs lg:text-sm">
                Explore our exhibitions and memorable moments
              </p>
            </div>

            <span className="rounded-full border border-[#0072ce]/15 bg-[#eaf6ff] px-2.5 py-1 text-[9px] font-bold text-[#0072ce] sm:px-3 sm:py-1.5 sm:text-[10px] lg:px-4 lg:text-xs">
              {fairCategories.length} Events
            </span>
          </div>

          {/* Event Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:gap-6">
            {fairCategories.map((fair, index) => (
              <motion.button
                key={fair.slug}
                type="button"
                onClick={() => openGallery(fair.slug)}
                className="group overflow-hidden rounded-xl border border-[#e1edf7] bg-white text-left shadow-[0_3px_14px_rgba(0,114,206,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#36B5F5] hover:shadow-[0_10px_28px_rgba(0,114,206,0.14)] focus:outline-none focus:ring-2 focus:ring-[#0072ce] sm:rounded-xl lg:rounded-2xl"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                {/* Event Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaf6ff]">
                  <img
                    src={fair.coverImage}
                    alt={fair.name}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061e3c]/85 via-[#061e3c]/10 to-transparent" />

                  <span className="absolute left-2.5 top-2.5 rounded-full border border-white/30 bg-white/95 px-2.5 py-1 text-[8px] font-bold tracking-wide text-[#0072ce] shadow-sm sm:left-3 sm:top-3 sm:text-[9px] lg:text-[10px]">
                    MECHNOVA EVENTS
                  </span>

                  <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0072ce] text-white shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#36B5F5] sm:right-3 sm:top-3 sm:h-8 sm:w-8 lg:h-9 lg:w-9">
                    <ArrowUpRight size={16} />
                  </span>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 lg:bottom-4 lg:left-4 lg:right-4">
                    <h4 className="text-base font-bold leading-tight text-white sm:text-lg md:text-xl lg:text-2xl">
                      {fair.name}
                    </h4>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-medium text-white/90 sm:text-[10px] lg:text-xs">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {fair.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <Images size={12} />
                        {fair.images.length} Photos
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between gap-2 p-2.5 sm:p-3 lg:p-4">
                  <div>
                    <p className="text-xs font-bold text-[#10243D] transition-colors group-hover:text-[#0072ce] sm:text-sm lg:text-base">
                      Explore Gallery
                    </p>
                    <p className="mt-0.5 text-[9px] text-gray-500 sm:text-[10px] lg:text-xs">
                      View event photographs
                    </p>
                  </div>

                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#eaf6ff] px-2.5 py-1.5 text-[9px] font-bold text-[#0072ce] transition-all group-hover:bg-[#0072ce] group-hover:text-white sm:px-3 sm:py-2 sm:text-[10px] lg:px-4 lg:text-xs">
                    View Gallery
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                <div className="h-[3px] w-full bg-gradient-to-r from-[#0072ce] via-[#36B5F5] to-[#a8e3ff] opacity-70 transition-opacity group-hover:opacity-100" />
              </motion.button>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="px-3 pb-6 sm:px-6 sm:pb-8 md:px-8 md:pb-10">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-xl bg-gradient-to-r from-[#0064b8] via-[#0072ce] to-[#36B5F5] px-4 py-5 sm:rounded-2xl sm:px-6 sm:py-6 md:px-8 md:py-7 lg:px-10 lg:py-8">
            <div className="absolute -right-12 -top-20 h-40 w-40 rounded-full border-[22px] border-white/10 sm:h-48 sm:w-48" />
            <div className="absolute -bottom-24 right-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

            <div className="relative flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
              <div>
                <h2 className="text-lg font-extrabold text-white sm:text-xl md:text-2xl lg:text-3xl">
                  Discover the Mechnova Difference
                </h2>

                <p className="mt-1 text-[10px] leading-relaxed text-white/90 sm:text-xs md:text-sm lg:text-base">
                  Explore our agricultural machinery and innovative solutions.
                </p>
              </div>

              <button
                type="button"
                onClick={() => router.push("/products")}
                className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-[#0072ce] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#10243D] hover:text-white sm:px-5 sm:py-2.5 sm:text-xs lg:px-6 lg:py-3 lg:text-sm"
              >
                Explore Products
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
