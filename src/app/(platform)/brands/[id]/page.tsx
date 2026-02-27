export const dynamic = "force-dynamic";

import Link from "next/link";
import ProductCard from "@/features/products/components/ProductCard";
import { getProductsByBrand } from "@/features/products/server/products.actions";
import { getBrandById } from "@/features/brands/server/brands.actions";

export default async function BrandProductsPage({
  params,
}: {
  // If your Next version gives “params is a Promise” warnings, keep this Promise type.
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ fixes the “params is a Promise” warning

  const brandRes = await getBrandById({ id });
  const brand = brandRes?.data;

  const productsRes = await getProductsByBrand({ brandId: id });
  const products = productsRes?.data ?? [];

  return (
    <>
      {/* Header */}
      <div className="bg-linear-to-r from-purple-600 to-purple-500 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-white/80 text-sm mb-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/brands" className="hover:underline">
              Brands
            </Link>{" "}
            /{" "}
            <span className="text-white font-medium">
              {brand?.name || "Brand"}
            </span>
          </nav>

          <h1 className="text-4xl font-bold text-white">Brand Products</h1>
          <p className="text-white/80 mt-2">
            Explore products from this brand
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="bg-gray-50 py-10 min-h-screen">
        <div className="container mx-auto px-4">
          <p className="text-gray-600 mb-6">
            Showing {products.length} products
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {products.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center text-gray-500 mt-14">
              No products found for this brand.
            </div>
          )}
        </div>
      </div>
    </>
  );
}