"use client";

import Image from "next/image";
import { useTranslation } from "@/lib/useTranslation";
import { ArrowUpRight } from "lucide-react";

function Industries() {
  const { t } = useTranslation();

  const industries = [
    {
      title: t("home.industries.agriculture.title"),
      desc: t("home.industries.agriculture.description"),
      image: "/mechnova/banner/Agriculture.webp",
    },
    {
      title: t("home.industries.forestry.title"),
      desc: t("home.industries.forestry.description"),
      image: "/mechnova/banner/Industrial.webp",
    },
    {
      title: t("home.industries.agroindustrial.title"),
      desc: t("home.industries.agroindustrial.description"),
      image: "/mechnova/banner/Agroindustrial.webp",
    },
    {
      title: t("home.industries.domestic.title"),
      desc: t("home.industries.domestic.description"),
      image: "/mechnova/banner/Landscaping.webp",
    },
    {
      title: t("home.industries.greenhouses.title"),
      desc: t("home.industries.greenhouses.description"),
      image: "/mechnova/banner/Forestry.webp",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f5f5f3] py-5 sm:py-7 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-4 md:px-6 lg:px-10">

        {/* HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-2.5 sm:mb-6 sm:gap-3 md:mb-10 md:flex-row md:items-end lg:mb-12">

          <div>
            <div className="mb-1.5 flex items-center gap-2 sm:mb-2 md:mb-3 md:gap-3">
              <span className="h-[2px] w-6 bg-gray-900 sm:w-8" />
              <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-gray-500 sm:text-[10px] md:text-[11px] md:tracking-[0.2em]">
                Our Industries
              </span>
            </div>

            <h2 className="max-w-3xl text-[23px] font-bold leading-tight tracking-tight text-gray-950 sm:text-2xl md:text-5xl lg:text-6xl">
              {t("home.industries.title")}
            </h2>
          </div>

          <p className="max-w-md text-[11px] leading-[1.5] text-gray-500 sm:text-xs sm:leading-5 md:text-sm md:leading-6">
            Powerful and dependable machinery solutions designed for
            agriculture, industry, landscaping and professional applications.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-12">

          {/* FEATURED INDUSTRY */}
          <div className="group relative overflow-hidden rounded-xl bg-gray-900 md:col-span-2 lg:col-span-7 lg:row-span-2 lg:rounded-[24px]">
            <div className="relative h-[260px] sm:h-[320px] md:h-[460px] lg:h-[600px]">

              <Image
                src={industries[0].image}
                alt={industries[0].title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 text-[10px] font-semibold text-white backdrop-blur-md sm:left-4 sm:top-4 sm:h-8 sm:w-8 md:left-6 md:top-6 md:h-9 md:w-9 md:text-xs">
                01
              </div>

              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-gray-900 sm:right-4 sm:top-4 sm:h-9 sm:w-9 md:right-6 md:top-6 md:h-10 md:w-10">
                <ArrowUpRight size={16} className="md:h-[19px] md:w-[19px] transition-transform duration-300 group-hover:rotate-45" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-5 md:p-8">
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/60 sm:text-[10px] md:text-xs md:tracking-[0.2em]">
                  Featured Industry
                </span>

                <h3 className="mt-1 max-w-2xl text-[22px] font-bold leading-tight text-white sm:mt-1.5 sm:text-3xl md:mt-2 md:text-5xl">
                  {industries[0].title}
                </h3>

                <p className="mt-1 max-w-xl text-[11px] leading-[1.5] text-white/75 sm:mt-2 sm:text-xs sm:leading-5 md:mt-3 md:text-base md:leading-6">
                  {industries[0].desc}
                </p>
              </div>
            </div>
          </div>

          {/* SECOND INDUSTRY */}
          <div className="group relative overflow-hidden rounded-xl bg-white lg:col-span-5 lg:rounded-[24px]">
            <div className="relative h-[190px] sm:h-[230px] lg:h-[290px]">

              <Image
                src={industries[1].image}
                alt={industries[1].title}
                fill
                sizes="(max-width: 1024px) 50vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute left-3 top-3 text-[10px] font-mono text-white/80 sm:left-4 sm:top-4 sm:text-xs md:left-5 md:top-5">
                02
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5">
                <div className="flex items-end justify-between gap-2 sm:gap-3">
                  <div>
                    <h3 className="text-base font-bold leading-tight text-white sm:text-lg md:text-2xl">
                      {industries[1].title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-[1.4] text-white/70 sm:text-xs sm:leading-5 md:mt-1.5 md:text-sm">
                      {industries[1].desc}
                    </p>
                  </div>

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 sm:h-8 sm:w-8 md:h-9 md:w-9">
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* THIRD INDUSTRY */}
          <div className="group relative overflow-hidden rounded-xl bg-white lg:col-span-5 lg:rounded-[24px]">
            <div className="relative h-[190px] sm:h-[230px] lg:h-[290px]">

              <Image
                src={industries[2].image}
                alt={industries[2].title}
                fill
                sizes="(max-width: 1024px) 50vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute left-3 top-3 text-[10px] font-mono text-white/80 sm:left-4 sm:top-4 sm:text-xs md:left-5 md:top-5">
                03
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5">
                <div className="flex items-end justify-between gap-2 sm:gap-3">
                  <div>
                    <h3 className="text-base font-bold leading-tight text-white sm:text-lg md:text-2xl">
                      {industries[2].title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-[1.4] text-white/70 sm:text-xs sm:leading-5 md:mt-1.5 md:text-sm">
                      {industries[2].desc}
                    </p>
                  </div>

                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 sm:h-8 sm:w-8 md:h-9 md:w-9">
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DOMESTIC */}
          <div className="group relative overflow-hidden rounded-xl bg-white lg:col-span-6 lg:rounded-[24px]">
            <div className="relative h-[200px] sm:h-[230px] lg:h-[290px]">

              <Image
                src={industries[3].image}
                alt={industries[3].title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-3 top-3 text-[10px] font-mono font-medium text-white/80 sm:left-4 sm:top-4 sm:text-xs md:left-5 md:top-5">
                04
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6">
                <div className="flex items-end justify-between gap-2 sm:gap-3 md:gap-4">
                  <div className="max-w-xl">
                    <h3 className="text-base font-bold leading-tight text-white sm:text-lg md:text-3xl">
                      {industries[3].title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-[1.4] text-white/70 sm:mt-1.5 sm:text-xs sm:leading-5 md:mt-2 md:text-base">
                      {industries[3].desc}
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 group-hover:bg-gray-900 group-hover:text-white sm:h-9 sm:w-9 md:h-10 md:w-10">
                    <ArrowUpRight size={16} className="md:h-[18px] md:w-[18px] transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GREENHOUSES */}
          <div className="group relative overflow-hidden rounded-xl bg-white lg:col-span-6 lg:rounded-[24px]">
            <div className="relative h-[200px] sm:h-[230px] lg:h-[290px]">

              <Image
                src={industries[4].image}
                alt={industries[4].title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-3 top-3 text-[10px] font-mono font-medium text-white/80 sm:left-4 sm:top-4 sm:text-xs md:left-5 md:top-5">
                05
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6">
                <div className="flex items-end justify-between gap-2 sm:gap-3 md:gap-4">
                  <div className="max-w-xl">
                    <h3 className="text-base font-bold leading-tight text-white sm:text-lg md:text-3xl">
                      {industries[4].title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-[1.4] text-white/70 sm:mt-1.5 sm:text-xs sm:leading-5 md:mt-2 md:text-base">
                      {industries[4].desc}
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 group-hover:bg-gray-900 group-hover:text-white sm:h-9 sm:w-9 md:h-10 md:w-10">
                    <ArrowUpRight size={16} className="md:h-[18px] md:w-[18px] transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Industries;
