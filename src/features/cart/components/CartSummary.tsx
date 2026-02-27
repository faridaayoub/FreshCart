"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBag,
  faLock,
  faTruck,
  faShieldAlt,
  faTag,
} from "@fortawesome/free-solid-svg-icons";

type CartSummaryProps = {
  totalCartPrice: number;
  numOfCartItems: number;
};

export default function CartSummary({
  totalCartPrice,
  numOfCartItems,
}: CartSummaryProps) {
  const shipping = totalCartPrice > 500 ? 0 : 40;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-24">
      {/* Header */}
      <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <FontAwesomeIcon icon={faShoppingBag} />
          Order Summary
        </h2>

        <p className="text-primary-100 text-sm mt-1">
          You have {numOfCartItems}{" "}
          {numOfCartItems === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="p-6 space-y-5">
        {/* Free Shipping Progress */}
        {shipping > 0 && (
          <div className="bg-linear-to-r from-orange-50 to-amber-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <FontAwesomeIcon
                icon={faTruck}
                className="text-orange-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Add {500 - totalCartPrice} EGP for free shipping
              </span>
            </div>

            <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-orange-400 to-amber-400"
                style={{
                  width: `${Math.min((totalCartPrice / 500) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Free Shipping Achieved */}
        {shipping === 0 && (
          <div className="bg-linear-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-2">
            <FontAwesomeIcon
              icon={faTruck}
              className="text-green-600"
            />
            <span className="font-semibold text-green-700">
              Free Shipping!
            </span>
          </div>
        )}

        {/* Price Breakdown */}
        <div className="space-y-3 text-gray-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">
              {totalCartPrice} EGP
            </span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-medium text-gray-900">
              {shipping} EGP
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200 pt-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-900">
              Total
            </span>
            <span className="text-2xl font-bold text-gray-900">
              {totalCartPrice + shipping} EGP
            </span>
          </div>
        </div>

        {/* Promo Code */}
        <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed rounded-xl text-sm font-medium text-gray-700">
          <FontAwesomeIcon icon={faTag} />
          Apply Promo Code
        </button>

        {/* Checkout Button */}
        <Link
          href="/checkout"
          className="w-full bg-linear-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition"
        >
          <FontAwesomeIcon icon={faLock} />
          Secure Checkout
        </Link>

        {/* Trust Badges */}
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500 pt-2">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon={faShieldAlt} className="text-green-600" />
            Secure Payment
          </div>

          <div className="w-px h-4 bg-gray-200" />

          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon={faTruck} className="text-blue-600" />
            Fast Delivery
          </div>
        </div>

        {/* Continue Shopping */}
        <Link
          href="/"
          className="block text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}