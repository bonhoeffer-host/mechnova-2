'use client';

import Footer from '@/components/layouts/footer';
import Header from '@/components/layouts/header';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/lib/useTranslation';

function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <header>
        <Header />
      </header>

      <main className="bg-white min-h-screen" data-page="about-v2">
        <div className="block h-14 sm:h-16 md:h-[4.5em]" aria-hidden="true" />

        {/* Full-width Banner */}
        <section className="w-full overflow-hidden">
          <div className="relative w-full h-40 sm:h-52 md:h-64 lg:h-80">
            <Image
              src="/about/about-banner.webp"
              alt="About Mechnova"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
          </div>
        </section>

        {/* Hero Section */}
        <section className="w-full bg-white py-7 sm:py-9 md:py-12 lg:py-14">
          <div className="container mx-auto px-4 sm:px-5 flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-10 max-w-6xl">
            <div className="w-full md:w-1/2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0072ce] leading-tight mb-3 md:mb-4">
                {t('about.title')}{' '}
                <span className="text-gray-900">
                  {t('about.companyName')}
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4 md:mb-5">
                {t('about.heroDescription')}
              </p>

              <Link href="/products">
                <button className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0072ce] text-white font-semibold rounded-full hover:scale-105 shadow-md transition-all text-sm sm:text-base md:text-lg border border-blue-100 cursor-pointer">
                  {t('about.exploreProducts')}
                </button>
              </Link>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100">
                <Image
                  src="/about/About2.webp"
                  alt="About Mechnova"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Company Story & Values */}
        <section className="w-full py-7 sm:py-9 md:py-12 lg:py-14 bg-[#cbe7ff]">
          <div className="container mx-auto px-4 sm:px-5 flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-10 items-center max-w-6xl">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-xl md:rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100">
                <Image
                  src="/about/About2.webp"
                  alt="Mechnova Team"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-3 md:gap-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0072ce] leading-tight">
                {t('about.ourStory')}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                {t('about.storyParagraph1')}
              </p>

              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                {t('about.storyParagraph2')}
              </p>

              <ul className="list-disc pl-5 text-sm sm:text-base text-gray-700 space-y-1 mt-1">
                <li>{t('about.features.performance')}</li>
                <li>{t('about.features.satisfaction')}</li>
                <li>{t('about.features.innovation')}</li>
                <li>{t('about.features.trusted')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="w-full py-7 sm:py-9 md:py-12 lg:py-14 bg-white">
          <div className="container mx-auto px-4 sm:px-5 flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-10 items-center max-w-6xl">
            <div className="w-full md:w-1/2 flex flex-col gap-3 md:gap-4">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0072ce] leading-tight">
                {t('about.mission')}
              </h3>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                {t('about.missionText')}
              </p>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0072ce] leading-tight mt-3 md:mt-5">
                {t('about.vision')}
              </h3>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                {t('about.visionText')}
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-xl md:rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100">
                <Image
                  src="/about/About3.webp"
                  alt="Mission and Vision"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Mechnova */}
        <section className="w-full py-7 sm:py-9 md:py-12 lg:py-14 bg-[#cbe7ff]">
          <div className="container mx-auto px-4 sm:px-5 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 md:mb-8 lg:mb-10 text-[#0072ce]">
              {t('about.whyChoose')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              <div className="bg-white rounded-xl md:rounded-2xl shadow-md border border-blue-100 p-5 sm:p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                <Image
                  src="https://images.pexels.com/photos/27516984/pexels-photo-27516984.png"
                  alt="Quality"
                  width={80}
                  height={80}
                  className="mb-3 rounded-full object-cover"
                />
                <h4 className="font-bold text-base sm:text-lg md:text-xl mb-2 text-[#0072ce]">
                  {t('about.quality.title')}
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t('about.quality.description')}
                </p>
              </div>

              <div className="bg-white rounded-xl md:rounded-2xl shadow-md border border-blue-100 p-5 sm:p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                <Image
                  src="https://images.pexels.com/photos/9385078/pexels-photo-9385078.jpeg"
                  alt="Support"
                  width={80}
                  height={80}
                  className="mb-3 rounded-full object-cover"
                />
                <h4 className="font-bold text-base sm:text-lg md:text-xl mb-2 text-[#0072ce]">
                  {t('about.support.title')}
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t('about.support.description')}
                </p>
              </div>

              <div className="bg-white rounded-xl md:rounded-2xl shadow-md border border-blue-100 p-5 sm:p-6 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all sm:col-span-2 md:col-span-1">
                <Image
                  src="https://images.pexels.com/photos/577514/pexels-photo-577514.jpeg"
                  alt="Innovation"
                  width={80}
                  height={80}
                  className="mb-3 rounded-full object-cover"
                />
                <h4 className="font-bold text-base sm:text-lg md:text-xl mb-2 text-[#0072ce]">
                  {t('about.innovation.title')}
                </h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {t('about.innovation.description')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full py-7 sm:py-9 md:py-11 bg-[#0072ce]">
          <div className="container mx-auto px-4 sm:px-5 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 max-w-6xl">
            <div className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center md:text-left leading-snug">
              {t('about.cta')}
            </div>

            <Link href="/contact">
              <button className="px-6 sm:px-7 py-2.5 sm:py-3 bg-white text-[#0072ce] font-semibold rounded-full hover:scale-105 shadow-md transition-all text-sm sm:text-base md:text-lg cursor-pointer">
                {t('about.ctaButton')}
              </button>
            </Link>
          </div>
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default AboutPage;
