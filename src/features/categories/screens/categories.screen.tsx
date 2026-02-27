import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { getAllCategories } from "@/features/categories/server/categories.actions";

export default async function CategoriesPage() {
  const response = await getAllCategories();
  const categories = response?.data ?? [];

  return (
    <>
      <div className="bg-linear-to-r from-green-600 to-green-500 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-white/80 text-sm mb-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span className="text-white font-medium">Categories</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon icon={faLayerGroup} className="text-white text-2xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white">All Categories</h1>
              <p className="text-white/80 mt-2">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {categories.map((category: any) => (
              <Link
                key={category._id}
                href={`/categories/${category._id}`}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-6 text-center group"
              >
                <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gray-100 mb-5">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}