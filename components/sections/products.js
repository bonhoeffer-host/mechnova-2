"use client";

import Image from "next/image";
import Link from "next/link";
import homeProducts from "../../data/homeProducts.json";
import { useEffect, useRef } from "react";
import { useTranslation } from "@/lib/useTranslation";

function chunkProducts(data, chunkSize) {
  const result = [];
  let i = 0;

  while (i < data[0].products.length) {
    const chunk = [];

    for (let cat = 0; cat < data.length; cat++) {
      if (data[cat].products[i]) {
        chunk.push({
          ...data[cat].products[i],
          category: data[cat].category,
        });
      }
    }

    if (chunk.length) result.push(chunk);
    i++;
  }

  return result;
}

function Products() {
  const { t } = useTranslation();
  const chunks = chunkProducts(homeProducts, 1);
  const flatProducts = chunks.flat();
  const repeatedProducts = [...flatProducts, ...flatProducts, ...flatProducts];

  const sliderRef = useRef(null);
  const animationRef = useRef();
  const pausedRef = useRef(false);
  const lastTimestampRef = useRef();

  useEffect(() => {
    if (!sliderRef.current || repeatedProducts.length === 0) return;

    const speed = 0.1;
    const slider = sliderRef.current;

    function step(timestamp) {
      if (pausedRef.current) {
        lastTimestampRef.current = undefined;
        animationRef.current = requestAnimationFrame(step);
        return;
      }

      if (lastTimestampRef.current === undefined) {
        lastTimestampRef.current = timestamp;
      }

      const elapsed = timestamp - lastTimestampRef.current;
      lastTimestampRef.current = timestamp;

      slider.scrollLeft += speed * elapsed;

      const totalWidth = slider.scrollWidth / 3;

      if (slider.scrollLeft >= totalWidth * 2) {
        slider.scrollLeft = totalWidth;
      }

      animationRef.current = requestAnimationFrame(step);
    }

    const totalWidth = slider.scrollWidth / 3;
    slider.scrollLeft = totalWidth;

    animationRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationRef.current);
  }, [repeatedProducts]);

  function handleMouseEnter() {
    pausedRef.current = true;
  }

  function handleMouseLeave() {
    pausedRef.current = false;
  }

  return (
    <section
      className="w-full bg-white py-5 sm:py-7 md:py-8"
      id="products"
    >
      <div className="container mx-auto px-3 sm:px-5">
        {/* SECTION HEADING */}
        <h2 className="mb-5 text-center text-[23px] font-bold leading-tight text-gray-900 sm:mb-7 sm:text-3xl md:mb-10 md:text-4xl lg:text-5xl">
          {t("home.products.title")}
        </h2>

        {/* PRODUCT SLIDER */}
        <div
          ref={sliderRef}
          className="scrollbar-hide flex gap-3 overflow-x-hidden overflow-y-hidden sm:gap-5 md:gap-6"
          style={{
            scrollBehavior: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {repeatedProducts.map((prod, idx) => (
            <Link
              href={prod.link}
              key={prod.name + idx}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group min-w-[155px] overflow-hidden rounded-xl bg-white shadow-md transition-transform duration-300 hover:scale-95 sm:min-w-[230px] sm:rounded-2xl md:min-w-[17rem] md:shadow-lg"
            >
              {/* IMAGE SECTION */}
              <div className="relative flex h-[135px] w-full items-center justify-center overflow-hidden bg-gray-50 sm:h-[190px] md:h-68">
                <Image
                  src={prod.image}
                  alt={prod.name}
                  fill
                  sizes="(max-width: 640px) 155px, (max-width: 768px) 230px, 272px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* CONTENT AREA */}
              <div className="bg-[#0a1a2a] px-2.5 py-3 text-center sm:px-4 sm:py-4 md:px-5 md:py-5">
                <h3 className="text-[13px] font-semibold leading-snug text-white transition-colors group-hover:text-yellow-300 sm:text-base md:text-lg">
                  {prod.name}
                </h3>

                <p className="mt-1 text-[10px] leading-snug text-gray-300 sm:text-xs md:text-sm">
                  {prod.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* EXPLORE ALL BUTTON */}
      <div className="mt-5 flex justify-center sm:mt-7 md:mt-8">
        <Link
          href="/products"
          className="rounded-full border border-blue-100 bg-[#0072ce] px-5 py-2 text-sm font-semibold text-white shadow transition-all hover:scale-105 sm:px-7 sm:py-2.5 sm:text-base md:px-8 md:py-3 md:text-xl"
        >
          {t("home.products.exploreAll")}
        </Link>
      </div>
    </section>
  );
}

export default Products;
