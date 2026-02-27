import logo from "../assets/mini-logo.png"
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export default function Footer() {
    return (
        <>
        <footer className="py-5 bg-gray-900 text-gray-500">
            <div className="container">
                <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-6 mb-6">
                {/* first part */}
                <div className="col-span-2 space-y-3">
                    <div className="bg-white rounded-lg p-2 inline-flex items-center gap-4">
                    <Image src={logo} alt="FreshCart" className="h-8 w-auto" priority />
                    <span className="text-[24px] font-bold  text-[#21323D]">
                    FreshCart
                     </span>
                    </div>
                    <p>
                    FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
                    </p>
                    <ul className="flex items-center gap-4">
                        <li>
                            <Link href="/">
                            <div className="rounded-full w-10 h-10 flex items-center justify-center overflow-hidden bg-slate-700 hover:bg-emerald-600 transition duration-100 ease-in-out">
                                <FontAwesomeIcon icon={faFacebookF} style={{color: "#ffffff",}} />
                            </div>
                            </Link>
                        </li>
                        <li>
                            <Link href="/">
                            <div className="rounded-full w-10 h-10 flex items-center justify-center overflow-hidden bg-slate-700 hover:bg-emerald-600 transition duration-100 ease-in-out">
                                <FontAwesomeIcon icon={faTwitter} style={{color: "#ffffff",}} />
                            </div>
                            </Link>
                        </li>
                        <li>
                            <Link href="/">
                            <div className="rounded-full w-10 h-10 flex items-center justify-center overflow-hidden bg-slate-700 hover:bg-emerald-600 transition duration-100 ease-in-out">
                                <FontAwesomeIcon icon={faInstagram} style={{color: "#ffffff",}} />
                            </div>
                            </Link>
                        </li>
                        <li>
                            <Link href="/">
                            <div className="rounded-full w-10 h-10 flex items-center justify-center overflow-hidden bg-slate-700 hover:bg-emerald-600 transition duration-100 ease-in-out">
                                <FontAwesomeIcon icon={faYoutube} style={{color: "#ffffff",}} />
                            </div>
                            </Link>
                        </li>
                    </ul>
                </div>
                {/* second part */}
                <div>
                    <h2 className="mb-3 text-lg font-semibold text-white">Shop</h2>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/products" className="hover:text-emerald-600 transition duration-100 ease-in-out">All Products</Link>
                        </li>
                        <li>
                            <Link href="/categories" className="hover:text-emerald-600 transition duration-100 ease-in-out">Categories</Link>
                        </li>
                        <li>
                            <Link href="/brands" className="hover:text-emerald-600 transition duration-100 ease-in-out">Brands</Link>
                        </li>
                        <li>
                            <Link href="/electronics" className="hover:text-emerald-600 transition duration-100 ease-in-out">Electronics</Link>
                        </li>
                        <li>
                            <Link href="/mens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Men's Fashion</Link>
                        </li>
                        <li>
                            <Link href="/womens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Women's Fashion</Link>
                        </li>
                    </ul>
                </div>
                {/* third part */}
                <div>
                    <h2 className="mb-3 text-lg font-semibold text-white">Account</h2>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/products" className="hover:text-emerald-600 transition duration-100 ease-in-out">My Account</Link>
                        </li>
                        <li>
                            <Link href="/categories" className="hover:text-emerald-600 transition duration-100 ease-in-out">Order History</Link>
                        </li>
                        <li>
                            <Link href="/brands" className="hover:text-emerald-600 transition duration-100 ease-in-out">Wishlist</Link>
                        </li>
                        <li>
                            <Link href="/electronics" className="hover:text-emerald-600 transition duration-100 ease-in-out">Shopping Cart</Link>
                        </li>
                        <li>
                            <Link href="/mens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Signin</Link>
                        </li>
                        <li>
                            <Link href="/womens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Create account</Link>
                        </li>
                    </ul>
                </div>
                {/* forth part */}
                <div>
                    <h2 className="mb-3 text-lg font-semibold text-white">Support</h2>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/products" className="hover:text-emerald-600 transition duration-100 ease-in-out">All Products</Link>
                        </li>
                        <li>
                            <Link href="/categories" className="hover:text-emerald-600 transition duration-100 ease-in-out">Categories</Link>
                        </li>
                        <li>
                            <Link href="/brands" className="hover:text-emerald-600 transition duration-100 ease-in-out">Brands</Link>
                        </li>
                        <li>
                            <Link href="/electronics" className="hover:text-emerald-600 transition duration-100 ease-in-out">Electronics</Link>
                        </li>
                        <li>
                            <Link href="/mens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Men's Fashion</Link>
                        </li>
                        <li>
                            <Link href="/womens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Women's Fashion</Link>
                        </li>
                    </ul>
                </div>
                {/* fifth part */}
                <div>
                    <h2 className="mb-3 text-lg font-semibold text-white">Legal</h2>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/products" className="hover:text-emerald-600 transition duration-100 ease-in-out">All Products</Link>
                        </li>
                        <li>
                            <Link href="/categories" className="hover:text-emerald-600 transition duration-100 ease-in-out">Categories</Link>
                        </li>
                        <li>
                            <Link href="/brands" className="hover:text-emerald-600 transition duration-100 ease-in-out">Brands</Link>
                        </li>
                        <li>
                            <Link href="/electronics" className="hover:text-emerald-600 transition duration-100 ease-in-out">Electronics</Link>
                        </li>
                        <li>
                            <Link href="/mens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Men's Fashion</Link>
                        </li>
                        <li>
                            <Link href="/womens-fashion" className="hover:text-emerald-600 transition duration-100 ease-in-out">Women's Fashion</Link>
                        </li>
                    </ul>
                </div>
                </div> 
                <div className="border-t border-gray-700 ">
                    <p className="text-sm text-gray-500 mt-6">
                    &copy; {new Date().getFullYear()} FreshCart. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
        </>
    );
}