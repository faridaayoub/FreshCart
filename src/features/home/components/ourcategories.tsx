import Image from "next/image";
import Link from "next/link";
import { getAllCategories } from "../../categories/server/categories.actions";

export default async function OurCategories() {
  const response = await getAllCategories();
  const categories = response.data; // this is Category[]

  return (
    <section className="py-12">
      <div className="container mx-auto">
        
    
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 bg-emerald-500 rounded-full"></span>
            <h2 className="text-3xl font-bold">
              Shop By <span className="text-emerald-500">Category</span>
            </h2>
          </div>

          <Link
            href="/categories"
            className="text-emerald-500 font-medium hover:underline"
          >
            View All Categories →
          </Link>
        </div>

        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/categories/${category.slug}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col items-center"
            >
              <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gray-100">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="mt-6 text-lg font-medium text-gray-700">
                {category.name}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
