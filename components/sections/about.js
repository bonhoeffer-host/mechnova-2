
import Image from "next/image";
import { useTranslation } from "@/lib/useTranslation";

function About() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full overflow-hidden py-6 sm:py-9 md:py-16 lg:py-18">

      {/* SLANTED BACKGROUND */}
      <div
        className="
          absolute inset-0
          bg-[#0072ce]
          -skew-y-3
          origin-top-left
          shadow-xl
        "
      />

      <div className="relative container mx-auto max-w-7xl px-3 sm:px-5 md:px-6">

        <div className="flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:gap-8 lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="w-full text-white md:w-1/2">

            <h2 className="mb-2.5 sm:mb-4 text-[23px] leading-tight font-extrabold sm:text-3xl md:mb-5 md:text-5xl">
              <span className="text-yellow-300">
                {t("home.about.title")}
              </span>
            </h2>

            <p className="mb-2 sm:mb-3 text-[12px] leading-[1.6] font-semibold opacity-90 sm:text-base sm:leading-6 md:text-lg">
              {t("home.about.reason1")}
            </p>

            <p className="mb-2 sm:mb-3 text-[12px] leading-[1.6] opacity-90 sm:text-base sm:leading-6 md:text-lg">
              {t("home.about.reason2")}
            </p>

            <p className="mb-0 text-[12px] leading-[1.6] font-semibold opacity-90 sm:text-base sm:leading-6 md:text-lg">
              {t("home.about.reason4")}
            </p>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex w-full justify-center md:w-1/2">

            <div
              className="
                relative
                h-[210px] w-[210px]
                overflow-hidden
                rounded-xl
                border-2 border-white/20
                shadow-xl
                backdrop-blur-md
                sm:h-[280px] sm:w-[280px]
                md:h-[340px] md:w-[340px]
                lg:h-[400px] lg:w-[400px]
              "
            >
              <Image
                src="/mechnova/banner/become-a-dealership.webp"
                alt="About Mechnova become a dealer"
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 210px, (max-width: 768px) 280px, 50vw"
                priority
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
