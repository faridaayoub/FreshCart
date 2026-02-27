"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRotateLeft,
  faCartShopping,
  faMinus,
  faPlus,
  faShareNodes,
  faShieldHalved,
  faTruckFast,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useMemo, useState } from "react";
import { Product } from "../../types/products.types";

function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const total = 5;

  return (
    <div className="flex items-center gap-1 text-yellow-400">
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i < full ? "" : "opacity-30"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductInfo({ product }: { product: Product }) {
  const {
    title,
    description,
    images,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
    quantity,
    brand,
    category,
  } = product;

  const [count, setCount] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  const finalPrice = priceAfterDiscount ?? price;

  const imgSrc =
    (Array.isArray(images) && images.length > 0 && images[activeImg]) ||
    imageCover;

  const totalPrice = useMemo(() => {
    return (finalPrice * count).toFixed(2);
  }, [finalPrice, count]);

   const isLowStock = quantity > 0 && quantity < 10;
  return (
    <section className="py-10 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* LEFT: Images */}
          <div className="lg:w-1/3 bg-white rounded-2xl shadow-sm p-6">
            <div className="relative w-full h-96">
              <Image
                src={imgSrc}
                alt={title}
                fill
                className="object-contain"
              />
            </div>

            {images?.length > 0 && (
              <div className="mt-6 flex gap-4">
                {images.slice(0, 3).map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    className={`relative w-24 h-24 rounded-lg border ${
                      idx === activeImg
                        ? "border-blue-500"
                        : "border-gray-200"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={title}
                      fill
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Info */}
          <div className="lg:w-2/3 bg-white rounded-2xl shadow-sm p-8">

            {/* Category + Brand */}
            <div className="flex gap-3 mb-3">
              {category?.name && (
                <span className="px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                  {category.name}
                </span>
              )}
              {brand?.name && (
                <span className="px-4 py-1 rounded-full bg-gray-100 text-gray-600 text-sm">
                  {brand.name}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <Stars value={ratingsAverage} />
              <span className="text-gray-600">
                {ratingsAverage} ({ratingsQuantity} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-gray-900 mb-4">
              {finalPrice} EGP
            </div>

        
            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
            {quantity > 0 ? (
                <span
                className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full ${
                    isLowStock
                    ? "bg-yellow-50 text-yellow-700"
                    : "bg-green-50 text-green-700"
                }`}
                >
                <span
                    className={`w-2 h-2 rounded-full ${
                    isLowStock ? "bg-yellow-600" : "bg-green-600"
                    }`}
                ></span>

                {isLowStock
                    ? `Only ${quantity} left - Order soon!`
                    : "In Stock"}
                </span>
            ) : (
                <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
                Out of Stock
                </span>
            )}
            </div>

            <hr className="my-6" />

            {/* Description */}
            <p className="text-gray-600 mb-6">
              {description}
            </p>

            {/* Quantity */}
            <div className="mb-6">
              <p className="mb-2 font-medium text-gray-700">Quantity</p>

              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-xl px-6 py-2 gap-6">
                  <button
                    type="button"
                    onClick={() => setCount((c) => Math.max(1, c - 1))}
                  >
                    <FontAwesomeIcon icon={faMinus} />
                  </button>

                  <span className="text-lg">{count}</span>

                  <button
                    type="button"
                    onClick={() => setCount((c) => c + 1)}
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </div>

                <span className="text-gray-500">
                  {quantity} available
                </span>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-gray-100 rounded-xl p-4 flex justify-between items-center mb-6">
              <span className="text-gray-600">Total Price:</span>
              <span className="text-2xl font-bold text-green-600">
                {totalPrice} EGP
              </span>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <FontAwesomeIcon icon={faCartShopping} />
                Add to Cart
              </button>

              <button
                type="button"
                className="flex-1 bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <FontAwesomeIcon icon={faBolt} />
                Buy Now
              </button>
            </div>

            {/* Wishlist + Share */}
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                className="flex-1 border border-gray-300 rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition"
              >
                <FontAwesomeIcon icon={faHeart} />
                Add to Wishlist
              </button>

              <button
                type="button"
                className="w-16 h-16 border border-gray-300 rounded-2xl flex items-center justify-center hover:bg-gray-50 transition"
              >
                <FontAwesomeIcon icon={faShareNodes} />
              </button>
            </div>

            {/* Feature Row */}
            <div className="mt-10 pt-8 border-t grid grid-cols-1 md:grid-cols-3 gap-8 border-gray-200">

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faTruckFast} className="text-green-600 text-xl" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Free Delivery</p>
                  <p className="text-gray-500 text-sm">Orders over $50</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faArrowRotateLeft} className="text-green-600 text-xl" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">30 Days Return</p>
                  <p className="text-gray-500 text-sm">Money back</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faShieldHalved} className="text-green-600 text-xl" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Secure Payment</p>
                  <p className="text-gray-500 text-sm">100% Protected</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}