"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

import ProductCard from "@/features/products/components/ProductCard";
import { Product } from "../../types/products.types";

export default function RelatedProducts({ products }: { products: Product[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-1.5 bg-green-600 rounded-full" />
            <h2 className="text-3xl font-bold text-gray-900">
              You May Also <span className="text-green-600">Like</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="related-prev w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 grid place-items-center"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>

            <button
              type="button"
              className="related-next w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 grid place-items-center"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".related-prev",
            nextEl: ".related-next",
          }}
          onBeforeInit={(swiper) => {
            // ensure swiper picks the buttons correctly
            // @ts-ignore
            swiper.params.navigation.prevEl = ".related-prev";
            // @ts-ignore
            swiper.params.navigation.nextEl = ".related-next";
          }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {products.map((p) => (
            <SwiperSlide key={p._id} className="pb-2">
              <ProductCard product={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}