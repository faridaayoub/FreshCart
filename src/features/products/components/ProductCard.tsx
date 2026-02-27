"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faHeart } from "@fortawesome/free-regular-svg-icons";
import { faPlus, faRotate } from "@fortawesome/free-solid-svg-icons";
import { Product } from "@/features/products/types/products.types";
import { addProductsToCart, getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { toast } from "react-toastify";
import { useMemo, useState } from "react";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "@/store/store";

function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const total = 5;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < full;
        const halfFilled = i === full && half;

        return (
          <span
            key={i}
            className={`text-yellow-400 text-sm ${
              filled ? "" : halfFilled ? "" : "opacity-30"
            }`}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const [loading, setLoading] = useState(false);

  const discount = useMemo(() => {
    if (product.priceAfterDiscount == null) return null;
    if (!product.price) return null;
    return Math.round(
      ((product.price - product.priceAfterDiscount) / product.price) * 100
    );
  }, [product.price, product.priceAfterDiscount]);

  const finalPrice = product.priceAfterDiscount ?? product.price;
  
  const dispatch = useAppDispatch()

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    e.stopPropagation();

    try {
      setLoading(true);

      const response = await addProductsToCart({ productId: product._id });

      if (response?.status === "success") {
        toast.success(response.message ?? "Added to cart");
        const cartInfo = await getLoggedUserCart()
        dispatch(setCartInfo(cartInfo));
      } else {
        toast.error(response?.message ?? "Failed to add to cart");
      }
    } catch (error) {
      toast.error("Failed to add to cart");
    } 
  };

  return (
    <>
    <div
      
      className="block rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer"
    >
      <div className="relative bg-white">
        {discount !== null ? (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-3 py-1 text-sm font-semibold text-white">
            -{discount}%
          </span>
        ) : null}

        {/* Right Icons */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button
            className="h-10 w-10 rounded-full bg-white shadow grid place-items-center text-gray-600 hover:text-emerald-600"
            aria-label="Add to wishlist"
          >
            <FontAwesomeIcon icon={faHeart} />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // TODO: compare/reset/etc.
            }}
            className="h-10 w-10 rounded-full bg-white shadow grid place-items-center text-gray-600 hover:text-emerald-600"
            aria-label="Compare"
          >
            <FontAwesomeIcon icon={faRotate} />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // TODO: quick view
            }}
            className="h-10 w-10 rounded-full bg-white shadow grid place-items-center text-gray-600 hover:text-emerald-600"
            aria-label="Quick view"
          >
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>

        {/* Image */}
        <div className="relative h-56 w-full">
        <Link href={`/products/${product._id}`}>
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-contain"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
            priority={false}
          />
        </Link>
        </div>
      </div>

      <div className="p-5">
      <Link href={`/products/${product._id}`}>
        <p className="text-xs text-gray-500 mb-1">{product.category?.name}</p>

        <h3 className="text-md text-gray-800 leading-snug line-clamp-2 min-h-11">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center gap-2">
          <Stars value={product.ratingsAverage} />
          <span className="text-sm text-gray-500">
            ({product.ratingsQuantity})
          </span>
        </div>
      </Link>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-gray-800">{finalPrice} EGP</div>

            {product.priceAfterDiscount != null ? (
              <div className="text-sm text-gray-400 line-through">
                {product.price} EGP
              </div>
            ) : null}
          </div>
      
          <button
            onClick={handleAddToCart}
            disabled={loading}
            className={`h-11 w-11 rounded-full grid place-items-center transition ${
              loading
                ? "bg-gray-300 text-white cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-emerald-700"
            }`}
            aria-label="Add to cart"
          >
            <FontAwesomeIcon icon={faPlus} className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  </>
  );
}