
"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Images,
  Building2,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import Header from "@/components/layouts/header";
import Footer from "@/components/layouts/footer";

// Event images data in the same file
const eventImages = [
  {
    coverImage: "/events/odisha-fair/1.webp",
    images: ["/events/odisha-fair/1.webp"],
    name: "Odisha Fair 2026",
    slug: "odisha-fair-2026",
    date: "2026-09-13",
    location: "Odisha, India",
    type: "Industrial Machinery Exhibition",
  },
  {
    coverImage: "/events/assam-warehouse/1.webp",
    images: ["/events/assam-warehouse/1.webp"],
    name: "Assam Warehouse Opening & Dealer Meet",
    slug: "assam-warehouse-opening",
    date: "2026-09-27",
    location: "Assam, India",
    type: "Warehouse Opening & Dealer Meet",
  },
  {
    coverImage: "/events/odisha-warehouse/1.webp",
    images: ["/events/odisha-warehouse/1.webp"],
    name: "Odisha Warehouse Opening & Dealer Meet",
    slug: "odisha-warehouse-opening",
    date: "2026-09-13",
    location: "Odisha, India",
    type: "Warehouse Opening & Dealer Meet",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Argentina-Fair.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/Argentina-Fair.png"],
    name: "Argentina Fair",
    slug: "argentina-fair",
    location: "Argentina",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/coimbatore-fair-home.webp",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/coimbatore-fair-home.webp"],
    name: "Coimbatore Fair",
    slug: "coimbatore-fair",
    location: "Coimbatore, India",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Colombia-Fair.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/Colombia-Fair.png"],
    name: "Colombia Fair",
    slug: "colombia-fair",
    location: "Colombia",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Domican-Republic.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/Domican-Republic.png"],
    name: "Dominican Republic",
    slug: "dominican-republic",
    location: "Dominican Republic",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Football-Event.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/Football-Event.png"],
    name: "Football Event",
    slug: "football-event",
    location: "India",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/indian-fair.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/indian-fair.png"],
    name: "Indian Fair",
    slug: "indian-fair",
    location: "India",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/Mexico-Fair.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/Mexico-Fair.png"],
    name: "Mexico Fair",
    slug: "mexico-fair",
    location: "Mexico",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/nicaragua-fair-home.webp",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/nicaragua-fair-home.webp"],
    name: "Nicaragua Fair",
    slug: "nicaragua-fair",
    location: "Nicaragua",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/peru-fair.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/peru-fair.png"],
    name: "Peru Fair",
    slug: "peru-fair",
    location: "Peru",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/usaid1.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/usaid1.png"],
    name: "USAID Event 1",
    slug: "usaid-event-1",
    location: "USA",
  },
  {
    coverImage: "https://bonhoeffermachines.com/en/public/events/webp/usaid2.png",
    images: ["https://bonhoeffermachines.com/en/public/events/webp/usaid2.png"],
    name: "USAID Event 2",
    slug: "usaid-event-2",
    location: "USA",
  },
];

export default function EventDetail({ params }) {
  const router = useRouter();
  const { slug } = React.use(params);

  const event = eventImages.find((item) => item.slug === slug);

  const otherEvents = eventImages
    .filter((item) => item.slug !== slug)
    .slice(0, 4);

  if (!event) {
    return (
      <>
        <Header />
        <main className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#0072ce]">
              <Images size={30} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              Event Not Found
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              The event you are looking for is not available.
            </p>
            <button
              onClick={() => router.push("/events")}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0072ce] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#005eaa]"
            >
              <ArrowLeft size={17} />
              Back to Events
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#0065b8] via-[#0072ce] to-[#36b5f5]">
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <motion.button
              onClick={() => router.push("/events")}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-3 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ArrowLeft size={15} />
              Back to Events
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white">
                <Building2 size={13} />
                Mechnova Events
              </span>

              <h1 className="text-xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                {event.name}
              </h1>

              <div className="mt-2 sm:mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-blue-50">
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} />
                  {event.location || "Location not specified"}
                </span>

                <span className="flex items-center gap-1.5">
                  <Images size={15} />
                  {event.images.length} Photos
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Event Content */}
        <section className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50 shadow-lg shadow-blue-900/5">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={event.coverImage}
                    alt={event.name}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 sm:p-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0072ce] px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white">
                    <CheckCircle2 size={13} />
                    Event Highlights
                  </span>
                  <h2 className="mt-1.5 sm:mt-2 text-base font-bold text-white sm:text-2xl">
                    {event.name}
                  </h2>
                </div>
              </div>
            </motion.div>

            {/* Event Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="rounded-xl sm:rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-3.5 sm:p-6 shadow-sm">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0072ce]">
                  Event Overview
                </span>

                <h2 className="mt-1 sm:mt-2 text-lg font-bold text-slate-800 sm:text-2xl">
                  Event Information
                </h2>

                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-slate-500">
                  Explore Mechnova&apos;s participation and event highlights
                  from exhibitions, dealer meets and industry events.
                </p>

                <div className="mt-3 sm:mt-5 space-y-2 sm:space-y-3">
                  <div className="flex items-start gap-2.5 sm:gap-3 rounded-lg sm:rounded-xl bg-white p-2.5 sm:p-3.5">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0072ce]">
                      <Building2 size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-slate-400">Event Name</p>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-800">
                        {event.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3 rounded-lg sm:rounded-xl bg-white p-2.5 sm:p-3.5">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0072ce]">
                      <MapPin size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-slate-400">Location</p>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-800">
                        {event.location || "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3 rounded-lg sm:rounded-xl bg-white p-2.5 sm:p-3.5">
                    <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0072ce]">
                      <Images size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-slate-400">Photo Gallery</p>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-800">
                        {event.images.length} Event Photos
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    document
                      .getElementById("event-gallery")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-3 sm:mt-5 flex w-full items-center justify-center gap-2 rounded-lg sm:rounded-xl bg-[#0072ce] px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:bg-[#005eaa]"
                >
                  Explore Photo Gallery
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Photo Gallery */}
          <motion.section
            id="event-gallery"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-7 sm:mt-14 scroll-mt-24"
          >
            <div className="mb-3 sm:mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0072ce]">
                  Event Moments
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-slate-800 sm:text-3xl">
                  Photo Gallery
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  A glimpse of our event activities and highlights.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-bold text-[#0072ce]">
                {event.images.length} Photos
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {event.images.map((image, index) => (
                <motion.div
                  key={`${image}-${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-100 bg-slate-100 shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={image}
                      alt={`${event.name} photo ${index + 1}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

                  <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold text-slate-700 opacity-0 shadow transition group-hover:opacity-100">
                    Photo {index + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Other Events */}
          <section className="mt-7 sm:mt-14 border-t border-slate-100 pt-5 sm:pt-10">
            <div className="mb-3 sm:mb-5 flex items-end justify-between gap-3">
              <div>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0072ce]">
                  Discover More
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-slate-800 sm:text-3xl">
                  Other Events
                </h2>
              </div>

              <button
                onClick={() => router.push("/events")}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0072ce] transition hover:text-[#005eaa] sm:text-sm"
              >
                View All
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {otherEvents.map((otherEvent) => (
                <motion.button
                  key={otherEvent.slug}
                  onClick={() =>
                    router.push(`/events/gallery/${otherEvent.slug}`)
                  }
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="group overflow-hidden rounded-lg sm:rounded-xl border border-slate-100 bg-white text-left shadow-sm transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image
                      src={otherEvent.coverImage}
                      alt={otherEvent.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2 rounded-full bg-white/90 px-2 py-1 text-[9px] sm:text-[10px] font-bold text-[#0072ce]">
                      {otherEvent.images.length} Photos
                    </span>
                  </div>

                  <div className="p-2.5 sm:p-4">
                    <h3 className="line-clamp-2 min-h-9 sm:min-h-10 text-xs sm:text-base font-bold text-slate-800 transition group-hover:text-[#0072ce]">
                      {otherEvent.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-[10px] sm:text-xs text-slate-500">
                      <MapPin size={12} className="shrink-0 text-[#0072ce]" />
                      <span className="truncate">
                        {otherEvent.location || "Location not specified"}
                      </span>
                    </p>

                    <span className="mt-2 sm:mt-3 inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-[#0072ce]">
                      View Event
                      <ArrowRight
                        size={13}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        </section>
      </main>

      <Footer />
    </>
  );
}
