
import Image from "next/image";
import { useTranslation } from "@/lib/useTranslation";

function About() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full overflow-hidden py-10 sm:py-12 md:py-16 lg:py-18">

      {/* Slanted Background */}
      <div
        className="
          absolute inset-0
          bg-[#0072ce]
          -skew-y-3
          origin-top-left
          shadow-xl
        "
      />

      <div className="relative container mx-auto max-w-7xl px-4 sm:px-6">

        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-10 lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="w-full text-white md:w-1/2">

            <h2 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl md:mb-5 md:text-5xl">
              <span className="text-yellow-300">
                {t("home.about.title")}
              </span>
            </h2>

            <p className="mb-3 text-base font-semibold leading-6 opacity-90 sm:text-lg">
              {t("home.about.reason1")}
            </p>

            <p className="mb-3 text-base leading-6 opacity-90 sm:text-lg">
              {t("home.about.reason2")}
            </p>

            <p className="mb-0 text-base font-semibold leading-6 opacity-90 sm:text-lg">
              {t("home.about.reason4")}
            </p>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex w-full justify-center md:w-1/2">

            <div
              className="
                relative
                h-[280px] w-[280px]
                overflow-hidden
                rounded-2xl
                border-4 border-white/20
                shadow-2xl
                backdrop-blur-md
                sm:h-[330px] sm:w-[330px]
                md:h-[360px] md:w-[360px]
                lg:h-[400px] lg:w-[400px]
              "
            >
              <Image
                src="/mechnova/banner/become-a-dealership.webp"
                alt="About Mechnova become a dealer"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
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
