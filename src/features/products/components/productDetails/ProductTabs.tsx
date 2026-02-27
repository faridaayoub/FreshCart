"use client";

import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBox,
  faStar,
  faTruckFast,
  faShieldHalved,
  faArrowRotateLeft,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { Product } from "../../types/products.types";

type TabKey = "details" | "reviews" | "shipping";

export default function ProductTabs({ product }: { product: Product }) {
  const { description, category, subcategory, brand, sold, ratingsAverage, ratingsQuantity } =
    product;

  const [tab, setTab] = useState<TabKey>("details");

  const ratingBars = useMemo(() => {
    // UI-only (mentor style): fake distribution that always sums to 100
    // Replace later when you have real reviews data.
    const five = 25;
    const four = 60;
    const three = 25;
    const two = 5;
    const one = 5;
    return [
      { label: "5 star", value: five },
      { label: "4 star", value: four },
      { label: "3 star", value: three },
      { label: "2 star", value: two },
      { label: "1 star", value: one },
    ];
  }, []);

  const tabBtn = (key: TabKey, label: string, icon: any) => {
    const active = tab === key;
    return (
      <button
        type="button"
        onClick={() => setTab(key)}
        className={`flex items-center gap-3 px-6 py-4 border-b-2 transition ${
          active
            ? "border-green-600 text-green-600"
            : "border-transparent text-gray-600 hover:text-gray-900"
        }`}
      >
        <FontAwesomeIcon icon={icon} />
        <span className="font-medium">{label}</span>
      </button>
    );
  };

  return (
    <>
    <div className="container">
    <section className="my-10">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Tabs Header */}
        <div className="flex flex-wrap border-b">
          {tabBtn("details", "Product Details", faBox)}
          {tabBtn("reviews", `Reviews (${ratingsQuantity ?? 0})`, faStar)}
          {tabBtn("shipping", "Shipping & Returns", faTruckFast)}
        </div>

        {/* Tabs Content */}
        <div className="p-8">
          {/* DETAILS */}
          {tab === "details" ? (
            <div>
              <h3 className="text-lg text-gray-900 mb-4">
                About this Product
              </h3>

              <p className="text-gray-500 leading-relaxed">
                {description}
              </p>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Product Information */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="text-md text-gray-900 mb-4">
                    Product Information
                  </h4>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-md">Category</span>
                      <span className="text-sm text-gray-900">
                        {category?.name ?? "-"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-md">Subcategory</span>
                      <span className="text-sm text-gray-900">
                        {subcategory?.[0]?.name ?? "-"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-md">Brand</span>
                      <span className="text-sm text-gray-900">
                        {brand?.name ?? "-"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-md">Items Sold</span>
                      <span className="text-sm text-gray-900">
                        {sold} sold
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Features */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="text-md  text-gray-900 mb-4">
                    Key Features
                  </h4>

                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                      Premium Quality Product
                    </li>
                    <li className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                      100% Authentic Guarantee
                    </li>
                    <li className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                      Fast & Secure Packaging
                    </li>
                    <li className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                      Quality Tested
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : null}

          {/* REVIEWS */}
          {tab === "reviews" ? (
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Left: Big rating */}
                <div className="lg:col-span-1">
                  <div className="text-5xl font-bold text-gray-900">
                    {Number(ratingsAverage ?? 0).toFixed(1)}
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-yellow-400">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i}>{s}</span>
                    ))}
                  </div>

                  <p className="mt-3 text-gray-500">
                    Based on {ratingsQuantity ?? 0} reviews
                  </p>
                </div>

                {/* Right: Bars */}
                <div className="lg:col-span-2 space-y-4">
                  {ratingBars.map((row) => (
                    <div key={row.label} className="flex items-center gap-4">
                      <div className="w-14 text-gray-600">{row.label}</div>

                      <div className="flex-1 h-3 rounded-full bg-gray-200 overflow-hidden">
                        <div
                          className="h-full bg-yellow-400 rounded-full"
                          style={{ width: `${Math.min(100, row.value)}%` }}
                        />
                      </div>

                      <div className="w-12 text-right text-gray-500">
                        {row.value}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 text-center">
                <div className="text-gray-400 text-4xl mb-4">
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="text-gray-500 mb-4">
                  Customer reviews will be displayed here.
                </p>
                <button
                  type="button"
                  className="text-green-600 font-semibold hover:underline"
                >
                  Write a Review
                </button>
              </div>
            </div>
          ) : null}

          {/* SHIPPING */}
          {tab === "shipping" ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Shipping Information */}
              <div className="bg-green-50 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center">
                    <FontAwesomeIcon icon={faTruckFast} className="text-xl" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    Shipping Information
                  </h4>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Free shipping on orders over $50
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Standard delivery: 3-5 business days
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Express delivery available (1-2 business days)
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Track your order in real-time
                  </li>
                </ul>
              </div>

              {/* Returns & Refunds */}
              <div className="bg-green-50 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center">
                    <FontAwesomeIcon icon={faArrowRotateLeft} className="text-2xl" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    Returns & Refunds
                  </h4>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    30-day hassle-free returns
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Full refund or exchange available
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Free return shipping on defective items
                  </li>
                  <li className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    Easy online return process
                  </li>
                </ul>
              </div>

              {/* Buyer Protection */}
              <div className="lg:col-span-2 bg-white border rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-2xl" />
                  </div>

                  <div>
                    <h4 className="text-lg  text-gray-900">
                      Buyer Protection Guarantee
                    </h4>
                    <p className="text-gray-500 mt-1">
                      Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described. We ensure your shopping experience is safe and secure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
    </div>
    </>
  );
}