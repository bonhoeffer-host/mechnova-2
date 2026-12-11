import HeroSlider from "./HeroSlider";
import Link from "next/link";
import { useTranslation } from "@/lib/useTranslation";
import { ArrowRight, Play, ShieldCheck, Zap, Award } from "lucide-react";

function Hero() {
  const { t } = useTranslation();

  const videoUrl = "https://www.youtube.com/watch?v=a30H8pk1cOg";

  return (
    <section className="relative w-full overflow-hidden bg-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-[100px]" />
        <div className="absolute top-[45%] -right-40 w-[500px] h-[500px] rounded-full bg-cyan-100/40 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#0072ce 1px, transparent 1px), linear-gradient(90deg, #0072ce 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* SLIDER */}
      <div className="relative z-10">
        <HeroSlider />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 pt-5 sm:pt-8 md:pt-12 lg:pt-14 pb-7 sm:pb-10 md:pb-14 lg:pb-16">

        <div className="grid lg:grid-cols-2 gap-5 sm:gap-8 md:gap-10 lg:gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">

            {/* BADGE */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 mb-2 sm:mb-4 rounded-full bg-blue-50 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0072ce] opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0072ce]" />
              </span>

              <span className="text-[10px] sm:text-sm font-bold tracking-wider text-[#0072ce] uppercase">
                Powering Progress
              </span>
            </div>

            {/* HEADING */}
            <h1 className="text-[25px] leading-[1.15] sm:text-3xl sm:leading-tight md:text-5xl xl:text-6xl font-bold text-gray-950 tracking-tight">
              <span className="block">
                <span className="text-[#0072ce]">Mechnova</span>
              </span>

              <span className="block mt-1 sm:mt-2">
                {t("home.welcome")}
              </span>
            </h1>

            {/* ACCENT */}
            <div className="flex items-center justify-center lg:justify-start gap-1.5 mt-3 sm:mt-5 mb-2.5 sm:mb-4">
              <span className="w-10 sm:w-14 h-1 rounded-full bg-[#0072ce]" />
              <span className="w-2.5 sm:w-3 h-1 rounded-full bg-cyan-400" />
              <span className="w-2 h-1 rounded-full bg-gray-300" />
            </div>

            {/* DESCRIPTION */}
            <p className="max-w-xl mx-auto lg:mx-0 text-[12px] leading-[1.6] sm:text-sm sm:leading-6 md:text-lg md:leading-7 text-gray-600">
              {t("home.heroDescription")}
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center lg:justify-start mt-4 sm:mt-6">

              <Link
                href="https://shop.mechnovamachines.in/products"
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-2xl bg-[#0072ce] text-white text-xs sm:text-base font-bold shadow-[0_12px_30px_rgba(0,114,206,0.25)] hover:bg-[#005fae] hover:shadow-[0_18px_40px_rgba(0,114,206,0.32)] hover:-translate-y-1 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => window.open(videoUrl, "_blank")}
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-xl sm:rounded-2xl border-2 border-gray-200 bg-white text-gray-800 text-xs sm:text-base font-bold shadow-sm hover:border-[#0072ce] hover:text-[#0072ce] hover:-translate-y-1 transition-all duration-300"
              >
                <span className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-blue-50 text-[#0072ce] group-hover:bg-[#0072ce] group-hover:text-white transition-all">
                  <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current ml-0.5" />
                </span>
                Watch Video
              </button>

            </div>

            {/* TRUST ITEMS */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-3 sm:gap-x-7 gap-y-2 mt-4 sm:mt-6">

              <div className="flex items-center gap-1.5 text-[11px] sm:text-sm text-gray-600">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#0072ce]" />
                <span>Reliable</span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] sm:text-sm text-gray-600">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#0072ce]" />
                <span>Powerful</span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] sm:text-sm text-gray-600">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#0072ce]" />
                <span>Trusted Quality</span>
              </div>

            </div>
          </div>

          {/* RIGHT VIDEO */}
          <div className="relative flex justify-center lg:justify-end mt-2 sm:mt-0">

            {/* DECORATIVE CIRCLE */}
            <div className="absolute -top-8 -right-4 sm:-top-12 sm:-right-8 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-[12px] sm:border-[18px] border-blue-100 opacity-70" />

            {/* VIDEO WRAPPER */}
            <div className="relative w-full max-w-[540px]">

              {/* BLUE BACK FRAME */}
              <div className="absolute -inset-1.5 sm:-inset-3 rounded-2xl sm:rounded-[34px] bg-gradient-to-br from-[#0072ce] to-cyan-400 opacity-20 blur-sm" />

              {/* VIDEO */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-[30px] bg-gray-900 border border-white shadow-[0_20px_50px_rgba(0,70,140,0.20)] sm:shadow-[0_30px_80px_rgba(0,70,140,0.25)] group">

                <video
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src="/hero_video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                {/* PLAY BUTTON */}
                <button
                  onClick={() => window.open(videoUrl, "_blank")}
                  className="absolute inset-0 m-auto w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-[#0072ce] shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300"
                  aria-label="Watch video"
                >
                  <Play className="w-5 h-5 sm:w-8 sm:h-8 fill-current ml-1" />
                </button>

                {/* VIDEO LABELS */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between">

                  <div className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[9px] sm:text-xs font-semibold">
                    MECHNOVA MACHINES
                  </div>

                  <div className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 text-[#0072ce] text-[9px] sm:text-xs font-bold">
                    WATCH
                  </div>

                </div>
              </div>

              {/* FLOATING PERFORMANCE CARD */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 sm:-left-8 bg-white rounded-2xl px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#0072ce]">
                  <Zap className="w-5 h-5" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Built For</p>
                  <p className="font-bold text-gray-900">Performance</p>
                </div>
              </div>

              {/* FLOATING NUMBER */}
              <div className="hidden sm:flex absolute -top-7 -left-7 sm:-left-10 w-20 h-20 rounded-2xl bg-[#0072ce] text-white flex-col items-center justify-center shadow-xl rotate-[-8deg]">

                <span className="text-2xl font-bold">01</span>
                <span className="text-[9px] tracking-widest uppercase opacity-80">
                  Power
                </span>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-gray-50/70 to-transparent pointer-events-none" />

    </section>
  );
}

export default Hero;
