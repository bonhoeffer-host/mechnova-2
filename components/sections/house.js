import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";

function House() {
  const { t } = useTranslation();

  const companies = [
    {
      name: "Bonhoeffer Machines",
      description: t("home.house.parentCompany"),
      url: "https://bonhoeffermachines.com",
      logo: "/logos/bonhoeffer_logo.png",
      number: "01",
      accent: "from-emerald-400 to-green-600",
    },
    {
      name: "Stevron Tools",
      description: t("home.house.hardwareDivision"),
      url: "https://stevrontools.com",
      logo: "/logos/stevron_black_logo.png",
      number: "02",
      accent: "from-gray-500 to-black",
    },
    {
      name: "Mechnova Machines",
      description: t("home.house.selfDivision"),
      url: "https://shop.mechnovamachines.in/products",
      logo: "/logo.png",
      number: "03",
      accent: "from-blue-500 to-purple-600",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden py-6 sm:py-9 md:py-14 lg:py-16 bg-gradient-to-br from-blue-700 via-blue-400 to-blue-700">

      {/* HEADER */}
      <div className="relative z-10 max-w-4xl mx-auto px-3 sm:px-5 text-center mb-4 sm:mb-7 md:mb-10">

        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 mb-2 sm:mb-4 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm">
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          <span className="text-[9px] sm:text-xs md:text-sm font-bold tracking-[0.15em] text-white uppercase">
            Our Brand Family
          </span>
        </div>

        <h2 className="text-[23px] leading-tight sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          {t("home.house.heading")}
        </h2>

        <div className="flex justify-center items-center gap-2 sm:gap-3 my-2 sm:my-4">
          <span className="w-9 sm:w-14 h-[2px] bg-white/40 rounded-full" />
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
          <span className="w-9 sm:w-14 h-[2px] bg-white/40 rounded-full" />
        </div>

        <p className="text-[11px] leading-[1.5] sm:text-sm md:text-lg sm:leading-6 md:leading-7 text-white/90 max-w-3xl mx-auto">
          Bonhoeffer launched 3 New Brands in 2024 after the immense success of
          Bonhoeffer in Latin America, including Mechnova, Stronwell and Stevron.
        </p>

      </div>

      {/* COMPANY CARDS */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-7 px-3 sm:px-5 lg:px-6">

        {companies.map((company) => (
          <Link
            key={company.name}
            href={company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <div className="relative h-full min-h-0 md:min-h-[370px] lg:min-h-[390px] overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] bg-white shadow-[0_12px_35px_rgba(0,0,0,0.16)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.28)]">

              {/* TOP GRADIENT LINE */}
              <div className={`absolute top-0 left-0 right-0 h-1 sm:h-1.5 bg-gradient-to-r ${company.accent}`} />

              {/* BACKGROUND NUMBER */}
              <div className="absolute top-2 right-4 sm:top-4 sm:right-6 text-[55px] sm:text-[80px] leading-none font-black text-gray-100 select-none">
                {company.number}
              </div>

              {/* LOGO */}
              <div className="relative mx-3 mt-4 sm:mx-5 sm:mt-6 h-24 sm:h-32 md:h-28 lg:h-36 rounded-xl sm:rounded-2xl bg-[#E9ECEF] border border-gray-200 shadow-inner flex items-center justify-center overflow-hidden">

                <div className={`absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br ${company.accent} opacity-[0.08] blur-2xl`} />

                <img
                  src={company.logo}
                  alt={`${company.name} Logo`}
                  className="relative z-10 max-h-[72px] sm:max-h-24 max-w-[78%] object-contain transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) fallback.style.display = "flex";
                  }}
                />

                <div
                  style={{ display: "none" }}
                  className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br ${company.accent} items-center justify-center text-white text-xl sm:text-2xl font-black`}
                >
                  {company.number}
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-3 sm:p-5 md:p-4 lg:p-6">

                <div className="flex items-center gap-1.5 mb-1.5 sm:mb-3">
                  <span className={`w-6 sm:w-8 h-1 rounded-full bg-gradient-to-r ${company.accent}`} />
                  <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Brand {company.number}
                  </span>
                </div>

                <h3 className="text-base sm:text-xl md:text-lg lg:text-2xl font-extrabold text-gray-900 transition-colors duration-300 group-hover:text-[#0072ce]">
                  {company.name}
                </h3>

                <p className="mt-1.5 sm:mt-2 text-gray-500 text-[11px] leading-[1.5] sm:text-sm md:text-[13px] lg:text-base sm:leading-6 md:leading-5 lg:leading-7">
                  {company.description}
                </p>

                {/* BOTTOM CTA */}
                <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-gray-100 flex items-center justify-between">

                  <span className="text-[11px] sm:text-sm font-bold text-gray-700 group-hover:text-[#0072ce] transition-colors">
                    Explore Brand
                  </span>

                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${company.accent} text-white flex items-center justify-center shadow-lg transition-all duration-500 group-hover:rotate-45 group-hover:scale-110`}>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                </div>

              </div>
            </div>
          </Link>
        ))}

      </div>

      {/* BOTTOM TEXT */}
      <div className="relative z-10 mt-4 sm:mt-7 md:mt-10 flex justify-center items-center gap-2 sm:gap-4 px-3 sm:px-6">
        <span className="hidden sm:block w-14 h-px bg-white/30" />

        <p className="text-[10px] sm:text-xs md:text-sm text-white/80 text-center">
          One vision • Multiple brands • One growing legacy
        </p>

        <span className="hidden sm:block w-14 h-px bg-white/30" />
      </div>

    </section>
  );
}

export default House;
