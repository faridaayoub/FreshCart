"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGift,
  faPhone,
  faHeadset,
  faChevronDown,
  faCartShopping,
  faUserPlus,
  faTruck,
  faEnvelope,
  faUser,
  faBars,
  faXmark,
  faMagnifyingGlass,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import logo from "../assets/mini-logo.png";
import { useSelector } from "react-redux";
import { AppState, useAppSelector } from "@/store/store";
import { useRouter } from "next/navigation";
import useLogout from "@/hooks/useLogout"


export default function Navbar() {
  const {logout} = useLogout()
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  const router = useRouter();

  const {numOfCartItems} = useAppSelector((state) => state.cart)

  const {isAuthenticated} = useSelector((appState:AppState) => appState.auth)

  return (
    <header className="w-full border-b border-gray-200 bg-white text-[14px]">
      <div className="mx-auto max-w-7xl px-4">
        {/* ================= TOP BAR ================= */}
        <div className="h-10 items-center justify-between border-b border-gray-200 text-gray-600 hidden sm:flex">
          {/* Left */}
          <div className="flex items-center gap-6 whitespace-nowrap">
            <div className="items-center gap-2 hidden sm:flex">
              <FontAwesomeIcon icon={faTruck} className="text-green-600 text-[14px]" />
              <span>Free Shipping on Orders 500 EGP</span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <FontAwesomeIcon icon={faGift} className="text-green-600 text-[14px]" />
              <span>New Arrivals Daily</span>
            </div>
          </div>

          {/* Right (desktop only) */}
          <div className="hidden md:flex items-center gap-6 whitespace-nowrap">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} className="text-gray-500 text-[14px]" />
              <a href="tel:+18001234567" className="hover:text-green-600">
                +1(800) 123-4567
              </a>
            </div>

            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} className="text-gray-500 text-[14px]" />
              <a href="mailto:support@freshcart.com" className="hover:text-green-600">
                support@freshcart.com
              </a>
            </div>

            <div className="h-5 w-px bg-gray-200" />
            {
          isAuthenticated ? <button
              onClick={logout}
              className="group flex items-center gap-2 hover:text-green-600"
            >
              <FontAwesomeIcon
                icon={faArrowRightFromBracket}
                className="text-gray-500 text-[14px] group-hover:text-green-600"
              />
              <span>Log Out</span>
            </button> : ( <>
            <Link href="/login" className="flex items-center gap-2 hover:text-green-600">
              <FontAwesomeIcon icon={faUser} className="text-gray-500 text-[14px] hover:text-green-600" />
              <span>Sign In</span>
            </Link>

            <Link href="/signup" className="flex items-center gap-2 hover:text-green-600">
              <FontAwesomeIcon icon={faUserPlus} className="text-gray-500 text-[14px] hover:text-green-600" />
              <span>Sign Up</span>
            </Link>
            </>
            )
        }
          </div>
        </div>
        

        {/* ================= MAIN NAVBAR ================= */}
        <div className="flex h-16 items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
            <Image src={logo} alt="FreshCart" className="h-8 w-auto" priority />
            <span className="text-[24px] font-bold leading-none text-gray-900">FreshCart</span>
          </Link>

          {/* Desktop-only area (no search outside panel) */}
          <div className="hidden lg:flex items-center gap-6 ml-auto">
            {/* Links */}
            <nav className="flex items-center gap-6 whitespace-nowrap">
              <Link href="/" className="text-[14px] font-medium text-gray-700 hover:text-green-600">
                Home
              </Link>
              <Link
                href="/products"
                className="text-[14px] font-medium text-gray-700 hover:text-green-600"
              >
                Shop
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-1 text-[14px] font-medium text-gray-700 hover:text-green-600">
                  Categories
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="text-[10px] text-gray-500 group-hover:rotate-180 transition-transform"
                  />
                </button>

                {/* Dropdown */}
                <div className="absolute left-0 p-3 top-full mt-3 w-fit rounded-2xl border border-gray-200 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link href="/categories" className="block px-4 py-2 text-sm text-[#2B3B47] hover:bg-gray-50">
                      All Categories
                    </Link>

                    <Link href="/categories" className="block px-4 py-2 text-sm text-[#2B3B47] hover:bg-gray-50">
                      Electronics
                    </Link>

                    <Link href="/categories" className="block px-4 py-2 text-sm text-[#2B3B47] hover:bg-gray-50">
                      Women's Fashion
                    </Link>

                    <Link href="/categories" className="block px-4 py-2 text-sm text-[#2B3B47] hover:bg-gray-50">
                      Men's Fashion
                    </Link>

                    <Link href="/categories" className="block px-4 py-2 text-sm text-[#2B3B47] hover:bg-gray-50">
                      Beauty & Health
                    </Link>
                  </div>
                </div>
              </div>
              <Link
                href="/brands"
                className="text-[14px] font-medium text-gray-700 hover:text-green-600"
              >
                Brands
              </Link>
            </nav>

            {/* Support */}
            <div className="flex items-center gap-3 whitespace-nowrap">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50">
                <FontAwesomeIcon icon={faHeadset} className="text-green-600 text-[14px]" />
              </div>

              <div className="leading-tight">
                <p className="text-[12px] text-gray-400">Support</p>
                <p className="text-[14px] font-semibold text-gray-800">24/7 Help</p>
              </div>

              <div className="ml-2 h-8 w-px bg-gray-200" />
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-4 whitespace-nowrap">
              <Link className="text-gray-500 hover:text-green-600" href='/wishlist'>
                <FontAwesomeIcon icon={faHeart} className="text-[18px]" />
              </Link>

              <Link href="/cart" className="relative text-gray-500 hover:text-green-600">
              <FontAwesomeIcon icon={faCartShopping} className="text-[20px]" />

              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {numOfCartItems}
              </span>
              </Link>
              {
                isAuthenticated ? (
                  <FontAwesomeIcon icon={faUser} className="text-[12px]" />
                ) : (<Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-green-600 px-5 py-2 text-[13px] font-semibold text-white hover:bg-green-700"
              >
                <FontAwesomeIcon icon={faUser} className="text-[12px]" />
                <span>Sign In</span>
              </Link>)
              }
              
            </div>
          </div>

          {/* Mobile right icons + hamburger */}
          <div className="ml-auto flex items-center gap-4 lg:hidden">
            <button className="text-gray-500 hover:text-gray-900" aria-label="Wishlist" onClick={() => router.push("/cart")}>
              <FontAwesomeIcon icon={faHeart} className="text-[20px]" />
            </button>

            <Link href="/cart" className="relative text-gray-500 hover:text-green-600">
              <FontAwesomeIcon icon={faCartShopping} className="text-[20px]" />

              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {numOfCartItems}
              </span>
              </Link>

            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-green-600 text-white hover:bg-green-700"
              aria-label="Open menu"
            >
              <FontAwesomeIcon icon={faBars} className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>

      {/* ===== Mobile Slide Over ===== */}
      {open && (
        <>
          {/* Overlay */}
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />

          {/* Panel */}
          <aside className="fixed inset-y-0 right-0 z-50 w-[320px] max-w-[85vw] bg-white shadow-xl">
            {/* Panel header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
                <Image src={logo} alt="FreshCart" className="h-7 w-auto" priority />
                <span className="text-[18px] font-bold text-gray-900">FreshCart</span>
              </Link>

              <button
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
                aria-label="Close menu"
              >
                <FontAwesomeIcon icon={faXmark} className="text-[16px]" />
              </button>
            </div>

            {/* Panel body */}
            <div className="px-4 py-4 space-y-5">
              {/* Search (ONLY inside panel) */}
              <div className="flex items-center rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm">
                <input
                  placeholder="Search products..."
                  className="w-full bg-transparent text-[13px] outline-none placeholder:text-gray-400"
                />
                <button className="grid h-9 w-9 place-items-center rounded-lg bg-green-600 text-white hover:bg-green-700">
                  <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[14px]" />
                </button>
              </div>

              {/* Links (smaller text) */}
              <nav className="space-y-4 text-[18px] font-medium text-[#2B3B47]">
                <Link href="/" onClick={closeMenu} className="block">
                  Home
                </Link>
                <Link href="/products" onClick={closeMenu} className="block">
                  Shop
                </Link>
                <Link href="/categories" onClick={closeMenu} className="block">
                  Categories
                </Link>
                <Link href="/brands" onClick={closeMenu} className="block">
                  Brands
                </Link>
              </nav>

              <div className="h-px bg-gray-200" />

              {/* Wishlist / Cart rows (smaller) */}
              <div className="space-y-4">
                <Link
                  href="/wishlist"
                  onClick={closeMenu}
                  className="flex items-center gap-3 text-[18px] text-[#2B3B47]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-500">
                    <FontAwesomeIcon icon={faHeart} className="text-[18px]" />
                  </span>
                  Wishlist
                </Link>

                <Link
                  href="/cart"
                  onClick={closeMenu}
                  className="flex items-center gap-3 text-[18px] text-[#2B3B47]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-green-50 text-green-600">
                    <FontAwesomeIcon icon={faCartShopping} className="text-[18px]" />
                  </span>
                  Cart
                </Link>
              </div>

              <div className="h-px bg-gray-200" />

              {/* Auth buttons (smaller) */}
              
                {
                  isAuthenticated ? (
                     <button
                    onClick={logout}
                    className="w-full rounded-xl bg-green-600 py-3 text-[16px] font-semibold text-white hover:bg-green-700"
                  >
                    Log Out
                  </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-xl bg-green-600 py-3 text-center text-[16px] font-semibold text-white hover:bg-green-700"
                >
                  Sign In
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="rounded-xl border-2 border-green-600 bg-green-50 py-3 text-center text-[16px] font-semibold text-green-700 hover:bg-green-100"
                >
                  Sign Up
                </Link>
              </div>
                  )
                }
                

              {/* Need help card (smaller) */}
              <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-green-50">
                    <FontAwesomeIcon icon={faHeadset} className="text-green-600 text-[16px]" />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-[#2B3B47]">Need Help?</p>
                    <p className="text-[14px] text-green-600">Contact Support</p>
                  </div>
                </div>
              </div>

              {/* Contact (smaller) */}
              <div className="space-y-2 pt-1 text-[13px] text-gray-600">
                <a href="tel:+18001234567" className="flex items-center gap-2 hover:text-gray-900">
                  <FontAwesomeIcon icon={faPhone} className="text-gray-500 text-[13px]" />
                  +1(800) 123-4567
                </a>
                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-2 hover:text-gray-900"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="text-gray-500 text-[13px]" />
                  support@freshcart.com
                </a>
              </div>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
