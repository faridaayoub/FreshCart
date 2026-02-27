"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Swal from 'sweetalert2'; 
import { faCheck, faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import type { CartItem as CartItemType } from "../types/cart.types";
import { removeProductFromCart, updateProductQuantity } from "../server/cart.actions";
import { toast } from "react-toastify";

import { removeProduct, setCartInfo } from "../store/cart.slice";
import { useAppDispatch } from "@/store/store";




export default function CartItem({ info }:{info: CartItemType}) {
  const { _id, count, price, product } = info;

  const { _id: productId, brand, category, imageCover, quantity, title, id } = product;

  const isLowStock = quantity > 0 && quantity < 10;
  const dispatch = useAppDispatch();


  const handleRemoveCartItem = async () => {
   const result = await Swal.fire({
        html: `
        <div class="text-center py-2">
            <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <svg
            class="w-8 h-8 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 7L5 7M10 11v6m4-6v6M9 7h6l1 2H8l1-2z"
            />
          </svg>
        </div>

        <h3 class="text-xl font-bold text-gray-900 mb-2">
          Remove Item?
        </h3>

        <p class="text-gray-500 text-sm leading-relaxed">
          Remove 
          <span class="font-semibold text-gray-700">
            ${title.slice(0, 40)}${title.length > 40 ? "..." : ""}
          </span> 
          from your cart?
        </p>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Remove",
    cancelButtonText: "Cancel",
    buttonsStyling: false,

    customClass: {
      popup: "rounded-2xl shadow-2xl border-0 p-0",
      htmlContainer: "p-6 m-0",
      actions: "px-6 pb-6 pt-0 gap-3 flex-row-reverse",

      confirmButton:
        `bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all`,

      cancelButton:
        `bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all`,
    },
  })



  if (result.isConfirmed){
    dispatch(removeProduct({id}))
    const response = await removeProductFromCart(id);
    toast.success('item removed from cart')
  }
};
  const handleUpdate = async (newCount:number) => {
    if (newCount < 0) return;
    try {
        const response = await updateProductQuantity(id, newCount);
        dispatch(setCartInfo(response))
    } catch (error) {
        console.log(error)
    }
  }

  return (
    <div className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300">
      <div className="p-4 sm:p-5">
        <div className="flex gap-4 sm:gap-6">
          {/* Product Image */}
          <Link href={`/products/${productId}`} className="relative shrink-0 group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-linear-to-br from-gray-50 via-white to-gray-100 p-3 border border-gray-100 overflow-hidden">
              <img
                src={imageCover}
                alt={title}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* In Stock Badge */}
            {quantity > 0 ? (
              <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                <FontAwesomeIcon icon={faCheck} className="text-[8px]" />
                {isLowStock ? `Only ${quantity} left` : "In Stock"}
              </div>
            ) : (
              <div className="absolute -bottom-1 -right-1 bg-red-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                Out of Stock
              </div>
            )}
          </Link>

          {/* Product Info */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Top Section */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-gray-400 mb-1">
                  {category?.name} <span className="text-gray-300">•</span> {brand?.name}
                </p>

                <Link
                  href={`/products/${productId}`}
                  className="block text-gray-900 font-bold text-lg leading-snug line-clamp-2 hover:text-green-600 transition"
                >
                  {title}
                </Link>
              </div>

              {/* Price */}
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-0.5">Price</p>
                <p className="text-lg font-extrabold text-gray-900">
                  {price} <span className="text-sm font-medium text-gray-400">EGP</span>
                </p>
              </div>
            </div>

            {/* Middle: Qty Controls + Stock */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <p className="text-sm text-gray-500">Quantity</p>

                <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden">
                  <button
                    type="button"
                    disabled = {count <= 1}
                    onClick={() => {
                        handleUpdate(count - 1)
                    }}
                    className="h-10 w-10 grid place-items-center text-gray-500 hover:bg-gray-50"
                    title="Decrease"
                  >
                    <FontAwesomeIcon icon={faMinus} className="text-sm" />
                  </button>

                  <div className="h-10 min-w-12 grid place-items-center font-semibold text-gray-900">
                    {count}
                  </div>

                  <button
                    type="button"
                    disabled = {count >= quantity }
                    onClick={() => {
                        handleUpdate(count + 1)
                    }}
                    className="h-10 w-10 grid place-items-center text-gray-500 hover:bg-gray-50"
                    title="Increase"
                  >
                    <FontAwesomeIcon icon={faPlus} className="text-sm" />
                  </button>
                </div>

                <span className="text-sm text-gray-400">{quantity} available</span>
              </div>

              {/* Line Total + Remove */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-0.5">Total</p>
                  <p className="text-xl font-bold text-gray-900">
                    {price * count}{" "}
                    <span className="text-sm font-medium text-gray-400">EGP</span>
                  </p>
                </div>

                <button
                  type="button"
                  className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-100 transition"
                  title="Remove item"
                  aria-label="Remove from cart"
                  onClick={handleRemoveCartItem}
                >
                  <FontAwesomeIcon icon={faTrash} className="text-sm" />
                </button>
              </div>
            </div>

            {/* Bottom Divider */}
            <div className="mt-5 border-t border-gray-100 pt-4 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Item ID: <span className="text-gray-500">{_id}</span>
              </p>

              <Link
                href={`/products/${productId}`}
                className="text-xs font-semibold text-green-600 hover:text-green-700 transition"
              >
                View product →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}