"use client";

import Link from "next/link";
import Image from "next/image";
import type { Brand } from "../types/brands.types";

type Props = {
  brand: Brand;
};

export default function BrandCard({ brand }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden group">
      <div className="p-6">
        <div className="relative w-full h-40 rounded-xl bg-gray-50 overflow-hidden grid place-items-center">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            className="object-contain p-6"
          />
        </div>

        <div className="pt-5 text-center">
          <h3 className="text-base font-semibold text-gray-900">{brand.name}</h3>

          <Link
            href={`/products?brand=${brand._id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 mt-2"
          >
            View Products →
          </Link>
        </div>
      </div>
    </div>
  );
}