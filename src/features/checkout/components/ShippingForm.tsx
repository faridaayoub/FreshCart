"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhone,
  faCity,
  faHome,
  faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ShippingAddressValues } from "../schemas/checkout.schema";

interface ShippingAddressProps {
  register: UseFormRegister<ShippingAddressValues>;
  errors: FieldErrors<ShippingAddressValues>;
}

export default function ShippingForm({ register, errors }: ShippingAddressProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <FontAwesomeIcon icon={faHome} />
          Shipping Address
        </h2>
        <p className="text-primary-100 text-sm mt-1">
          Where should we deliver your order?
        </p>
      </div>

      {/* Body */}
      <div className="p-6 space-y-5">
        {/* Info Box */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 flex gap-3">
          <div className="mt-0.5">
            <FontAwesomeIcon icon={faInfoCircle} className="text-blue-600 text-sm" />
          </div>
          <div>
            <p className="text-sm text-blue-800 font-medium">
              Delivery Information
            </p>
            <p className="text-xs text-blue-600 mt-0.5">
              Please ensure your address is accurate for smooth delivery
            </p>
          </div>
        </div>

        {/* Address Details */}
        <div>
          <label
            htmlFor="details"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Street Address <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="text-gray-500 text-sm"
              />
            </div>

            <textarea
              id="details"
              rows={1}
              placeholder="Street name, building number, floor, apartment ..."
              className={`w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition ${
                errors.details
                  ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  : "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              }`}
              {...register("details")}
            />
          </div>

          {errors.details && (
            <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-500" />
              {String(errors.details.message)}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faPhone} className="text-gray-500 text-sm" />
            </div>

            <input
              type="tel"
              id="phone"
              placeholder="01xxxxxxxxxx"
              className={`w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition ${
                errors.phone
                  ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  : "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              }`}
              {...register("phone")}
            />

            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
              Egyptian numbers only
            </span>
          </div>

          {errors.phone && (
            <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-500" />
              {String(errors.phone.message)}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label
            htmlFor="city"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            City <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <FontAwesomeIcon icon={faCity} className="text-gray-500 text-sm" />
            </div>

            <input
              type="text"
              id="city"
              placeholder="Cairo"
              className={`w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition ${
                errors.city
                  ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  : "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              }`}
              {...register("city")}
            />
          </div>

          {errors.city && (
            <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
              <span className="inline-block w-1 h-1 rounded-full bg-red-500" />
              {String(errors.city.message)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}