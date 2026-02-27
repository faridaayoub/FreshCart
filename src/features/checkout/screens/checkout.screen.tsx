"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBox,
  faReceipt,
  faShieldAlt,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  shippingAddressSchema,
  type ShippingAddressValues,
} from "../schemas/checkout.schema";

import ShippingForm from "../components/ShippingForm";
import PaymentMethods from "../components/PaymentMethod"; 

import { createCashOrder, createOnlineOrder } from "../server/checkout.actions";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { toast } from "react-toastify";
import { clearCart } from "@/features/cart/store/cart.slice";

export default function CheckoutScreen() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  const { cartId } = useAppSelector((state) => state.cart);

  const dispatch = useAppDispatch()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ShippingAddressValues>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(shippingAddressSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<ShippingAddressValues> = async (values) => {
    try {
      if (!cartId) return;

      if (paymentMethod === "cash") {
        const response = await createCashOrder({
          cartId,
          shippingAddress: values,
        });

        if (response.status === "success") {
          dispatch(clearCart());
          toast.success("Order Created Successfully");
          reset();

          setTimeout(() => {
            router.push("/orders");
          }, 3000);
        } else {
          toast.error(response.message || "Failed to create order");
        }
      } else {
        const response = await createOnlineOrder({
          cartId,
          shippingAddress: values,
          url: window.location.origin,
        });

        if (response.status === "success") {
          toast.success("Redirecting to payment gateway...");

          const sessionUrl = response.session?.url;
          if (!sessionUrl) {
            toast.error("No payment session URL returned");
            return;
          }

          setTimeout(() => {
            window.location.href = sessionUrl;
          }, 3000);
        } else {
          toast.error(response.message || "Failed to start payment session");
        }
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  };

  return (
    <div className="bg-linear-to-b from-gray-50 to-white min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link href="/cart" className="hover:text-primary-600 transition">
              Cart
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>

          {/* Page Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-linear-to-br from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faReceipt} />
                </span>
                Complete Your Order
              </h1>
              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>

            <Link
              href="/cart"
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to Cart
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-6">
              <ShippingForm register={register} errors={errors} />

              <PaymentMethods
                onChange={setPaymentMethod}
                selected={paymentMethod}
              />
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Order Summary
                </h2>

                {/* Static Example Item */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                  <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                    <div className="w-full h-full bg-gray-200 rounded-md" />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Product Name
                    </p>
                    <p className="text-xs text-gray-500">1 × 500 EGP</p>
                  </div>

                  <p className="text-sm font-bold text-gray-900">500 EGP</p>
                </div>

                <hr className="border-gray-100 my-4" />

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>500 EGP</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>

                  <hr className="border-gray-100" />

                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      Total
                    </span>

                    <div className="text-right">
                      <span className="text-2xl font-bold text-primary-600">
                        500
                      </span>
                      <span className="text-sm text-gray-500 ml-1">EGP</span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-6 bg-linear-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processing..." : "Place Order"}
                </button>

                {/* Features Row */}
                <div className="mt-6 flex items-center gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faShieldAlt} className="text-green-500" />
                    <span>Secure</span>
                  </div>

                  <div className="w-px h-4 bg-gray-200" />

                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faTruck} className="text-blue-500" />
                    <span>Fast Delivery</span>
                  </div>

                  <div className="w-px h-4 bg-gray-200" />

                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faBox} className="text-orange-500" />
                    <span>Easy Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}