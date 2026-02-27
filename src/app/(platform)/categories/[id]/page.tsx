export const dynamic = "force-dynamic";

import Link from "next/link";
import { getProductsByCategory } from "@/features/products/server/products.actions";
import ProductCard from "@/features/products/components/ProductCard";
import { getAllCategories } from "@/features/categories/server/categories.actions";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; 

  const productsRes = await getProductsByCategory({ categoryId: id });
  const products = productsRes?.data ?? [];

  const categoriesRes = await getAllCategories();
  const categories = categoriesRes?.data ?? [];
  const category = categories.find((c: any) => c._id === id);

  return (
    <>
      <div className="bg-green-600 py-20">
        <div className="container mx-auto px-4">
          <nav className="text-white/80 text-sm mb-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/categories" className="hover:underline">
              Categories
            </Link>{" "}
            /{" "}
            <span className="text-white font-medium">
              {category?.name || "Category"}
            </span>
          </nav>

          <h1 className="text-5xl font-bold text-white">{category?.name || "Category"}</h1>
          <p className="text-white/80 mt-4 text-lg">
            Showing products in this category
          </p>
        </div>
      </div>

      <div className="bg-gray-100 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <p className="text-gray-600 mb-8 text-lg">
            Showing {products.length} products
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {products.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}