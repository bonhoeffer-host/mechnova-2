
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
    <section className="relative overflow-hidden bg-[#f5f5f3] py-10 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end lg:mb-12">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-gray-900" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
                Our Industries
              </span>
            </div>

            <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl md:text-5xl lg:text-6xl">
              {t("home.industries.title")}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-gray-500 md:text-sm">
            Powerful and dependable machinery solutions designed for
            agriculture, industry, landscaping and professional applications.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-12">

          {/* FEATURED INDUSTRY */}
          <div className="group relative overflow-hidden rounded-2xl bg-gray-900 md:col-span-2 lg:col-span-7 lg:row-span-2 lg:rounded-[24px]">
            <div className="relative h-[360px] sm:h-[420px] md:h-[460px] lg:h-[600px]">

              <Image
                src={industries[0].image}
                alt={industries[0].title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xs font-semibold text-white backdrop-blur-md sm:left-6 sm:top-6">
                01
              </div>

              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-gray-900 sm:right-6 sm:top-6">
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 md:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-xs">
                  Featured Industry
                </span>

                <h3 className="mt-2 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                  {industries[0].title}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-5 text-white/75 sm:mt-3 sm:leading-6 md:text-base">
                  {industries[0].desc}
                </p>
              </div>
            </div>
          </div>

          {/* SECOND INDUSTRY */}
          <div className="group relative overflow-hidden rounded-2xl bg-white lg:col-span-5 lg:rounded-[24px]">
            <div className="relative h-[250px] sm:h-[280px] lg:h-[290px]">

              <Image
                src={industries[1].image}
                alt={industries[1].title}
                fill
                sizes="(max-width: 1024px) 50vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute left-5 top-5 text-xs font-mono text-white/80">
                02
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-end justify-between gap-3">

                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {industries[1].title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-white/70">
                      {industries[1].desc}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gray-900">
                    <ArrowUpRight size={17} />
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* THIRD INDUSTRY */}
          <div className="group relative overflow-hidden rounded-2xl bg-white lg:col-span-5 lg:rounded-[24px]">
            <div className="relative h-[250px] sm:h-[280px] lg:h-[290px]">

              <Image
                src={industries[2].image}
                alt={industries[2].title}
                fill
                sizes="(max-width: 1024px) 50vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute left-5 top-5 text-xs font-mono text-white/80">
                03
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-end justify-between gap-3">

                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {industries[2].title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-white/70">
                      {industries[2].desc}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gray-900">
                    <ArrowUpRight size={17} />
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* DOMESTIC */}
          <div className="group relative overflow-hidden rounded-2xl bg-white lg:col-span-6 lg:rounded-[24px]">
            <div className="relative h-[260px] sm:h-[280px] lg:h-[290px]">

              <Image
                src={industries[3].image}
                alt={industries[3].title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-5 top-5 text-xs font-mono font-medium text-white/80">
                04
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4">

                  <div className="max-w-xl">
                    <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl">
                      {industries[3].title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-5 text-white/70 md:text-base">
                      {industries[3].desc}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 group-hover:bg-gray-900 group-hover:text-white">
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* GREENHOUSES */}
          <div className="group relative overflow-hidden rounded-2xl bg-white lg:col-span-6 lg:rounded-[24px]">
            <div className="relative h-[260px] sm:h-[280px] lg:h-[290px]">

              <Image
                src={industries[4].image}
                alt={industries[4].title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-5 top-5 text-xs font-mono font-medium text-white/80">
                05
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4">

                  <div className="max-w-xl">
                    <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl">
                      {industries[4].title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-5 text-white/70 md:text-base">
                      {industries[4].desc}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 transition-all duration-300 group-hover:bg-gray-900 group-hover:text-white">
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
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
