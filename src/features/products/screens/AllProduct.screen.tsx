"use client";

import { useEffect, useState } from "react";
import { getProducts } from "../server/products.actions";
import ProductCard from "../components/ProductCard";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";

export default function ProductScreen() {
  const [products, setProducts] = useState<any[]>([]); 

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await getProducts();

      if (response?.data) {
        setProducts(response.data);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div className="bg-linear-to-r from-green-600 to-green-500 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-white/80 text-sm mb-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span className="text-white font-medium">All Products</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon icon={faBoxOpen} className="text-white text-2xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white">All Products</h1>
              <p className="text-white/80 mt-2">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-gray-50 py-10 min-h-screen">
        <div className="container mx-auto px-4">

          <p className="text-gray-600 mb-6">
            Showing {products.length} products
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}