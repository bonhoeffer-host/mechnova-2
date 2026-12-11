"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";

function Segment() {
  const { t } = useTranslation();

  const segments = [
    {
      title: t("home.segments.gardeningForestry.title"),
      image: "/segment/brush-cutter-grass-cutting-machine.webp",
      link: "https://shop.mechnovamachines.in/brush-cutter",
      desc: t("home.segments.gardeningForestry.description"),
    },
    {
      title: t("home.segments.fumigation.title"),
      image: "/segment/chainsaw.webp",
      link: "https://shop.mechnovamachines.in/chainsaw",
      desc: t("home.segments.fumigation.description"),
    },
    {
      title: t("home.segments.diesel.title"),
      image: "/segment/petrol-water-pump.webp",
      link: "https://shop.mechnovamachines.in/gasoline-water-pump",
      desc: t("home.segments.diesel.description"),
    },
    {
      title: t("home.segments.domestic.title"),
      image: "/segment/petrol-engine.webp",
      link: "https://shop.mechnovamachines.in/gasoline-engine",
      desc: t("home.segments.domestic.description"),
    },
    {
      title: t("home.segments.agroIndustrial.title"),
      image: "/segment/power-weeder.webp",
      link: "https://shop.mechnovamachines.in/power-weeder",
      desc: t("home.segments.agroIndustrial.description"),
    },
  ];

  return (
    <section
      id="segments"
      className="relative overflow-hidden bg-[#f5f5f2] py-6 sm:py-9 md:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1450px] px-3 sm:px-5 lg:px-10">

        {/* HEADER */}
        <div className="mb-5 sm:mb-8 md:mb-12 flex flex-col justify-between gap-2 sm:gap-4 md:flex-row md:items-end">

          <div>
            <div className="mb-2 sm:mb-3 md:mb-4 flex items-center gap-2 sm:gap-3">
              <span className="h-px w-7 sm:w-10 md:w-12 bg-gray-900" />

              <span className="text-[9px] sm:text-[11px] md:text-xs font-bold uppercase tracking-[0.22em] text-gray-500">
                Mechnova Solutions
              </span>
            </div>

            <h2 className="max-w-4xl text-[23px] leading-[1.15] sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-950">
              {t("home.segments.title")}
            </h2>
          </div>

          <p className="max-w-md text-[11px] leading-[1.6] sm:text-sm sm:leading-6 md:text-base text-gray-500">
            {t("home.segments.subpara")}
          </p>

        </div>

        {/* TIMELINE */}
        <div className="relative">

          {/* CENTER LINE */}
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gray-300 lg:block" />

          <div className="space-y-6 sm:space-y-8 md:space-y-12 lg:space-y-16">

            {segments.map((segment, i) => {
              const reverse = i % 2 !== 0;

              return (
                <div
                  key={i}
                  className="relative grid items-center lg:grid-cols-2"
                >

                  {/* IMAGE */}
                  <div
                    className={`${
                      reverse
                        ? "lg:order-2 lg:pl-14 xl:pl-20"
                        : "lg:pr-14 xl:pr-20"
                    }`}
                  >

                    <Link
                      href={segment.link}
                      className="group relative block"
                    >

                      {/* OUTER FRAME */}
                      <div className="relative rounded-[18px] sm:rounded-[26px] lg:rounded-[34px] border border-gray-200 bg-white p-1.5 sm:p-2.5 lg:p-3 shadow-[0_12px_35px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:shadow-[0_25px_70px_rgba(0,0,0,0.10)]">

                        {/* IMAGE */}
                        <div className="relative overflow-hidden rounded-[14px] sm:rounded-[20px] lg:rounded-[26px] bg-[#eeeeeb]">

                          <Image
                            src={segment.image}
                            alt={segment.title}
                            width={1400}
                            height={950}
                            priority={i < 2}
                            className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />

                          {/* SUBTLE OVERLAY */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                        </div>

                        {/* NUMBER */}
                        <div className="absolute -top-2.5 sm:-top-4 lg:-top-5 left-4 sm:left-6 lg:left-8 flex h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[10px] sm:text-xs font-bold text-gray-900 shadow-md">
                          {String(i + 1).padStart(2, "0")}
                        </div>

                        {/* ARROW */}
                        <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 lg:bottom-7 lg:right-7 flex h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-all duration-300 group-hover:scale-110">
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:rotate-45"
                          />
                        </div>

                      </div>

                    </Link>

                  </div>

                  {/* CENTER DOT */}
                  <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-[5px] border-[#f5f5f2] bg-gray-900">
                      <div className="h-1 w-1 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div
                    className={`mt-2.5 sm:mt-4 lg:mt-0 ${
                      reverse
                        ? "lg:order-1 lg:pr-14 xl:pr-20 lg:text-right"
                        : "lg:pl-14 xl:pl-20"
                    }`}
                  >

                    <div
                      className={`max-w-xl ${
                        reverse ? "lg:ml-auto" : ""
                      }`}
                    >

                      {/* SMALL LABEL */}
                      <div
                        className={`flex items-center gap-2 sm:gap-3 ${
                          reverse ? "lg:justify-end" : ""
                        }`}
                      >

                        <span className="font-mono text-[10px] sm:text-xs text-gray-400">
                          0{i + 1}
                        </span>

                        <span className="h-px w-6 sm:w-8 bg-gray-300" />

                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                          Segment
                        </span>

                      </div>

                      {/* TITLE */}
                      <h3 className="mt-2 sm:mt-3 lg:mt-4 text-[19px] leading-[1.2] sm:text-2xl md:text-3xl lg:text-5xl font-bold tracking-tight text-gray-950">
                        {segment.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-2 sm:mt-3 lg:mt-4 max-w-lg text-[11px] leading-[1.6] sm:text-sm md:text-base sm:leading-6 md:leading-7 text-gray-500">
                        {segment.desc}
                      </p>

                      {/* LINK */}
                      <Link
                        href={segment.link}
                        className={`group/link mt-3 sm:mt-4 lg:mt-6 inline-flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-gray-900 ${
                          reverse ? "lg:flex-row-reverse" : ""
                        }`}
                      >

                        Explore Products

                        <span className="flex h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full border border-gray-300 transition-all duration-300 group-hover/link:border-gray-900 group-hover/link:bg-gray-900 group-hover/link:text-white">

                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover/link:rotate-45"
                          />

                        </span>

                      </Link>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-6 sm:mt-9 md:mt-14 border-t border-gray-200 pt-4 sm:pt-6 md:pt-8">

          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                Built for Performance
              </p>

              <p className="mt-1 text-[11px] sm:text-sm text-gray-500">
                Explore the complete Mechnova product range.
              </p>
            </div>

            <Link
              href="https://shop.mechnovamachines.in/products"
              className="group inline-flex w-fit items-center gap-2 sm:gap-3 rounded-full bg-gray-900 px-4 sm:px-6 md:px-7 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white transition-all hover:bg-gray-800"
            >
              View All Products

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Segment;
