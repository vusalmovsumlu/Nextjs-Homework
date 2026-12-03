import Link from "next/link";
import { ReactNode } from "react";

const categories = ["Jackets", "Tops", "Footwear", "Accessories"];

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full max-w-6xl gap-6 md:grid-cols-[220px_1fr]">
      <aside className="rounded-xl bg-stone-800 p-5">
        <h2 className="mb-5 text-xl font-bold text-white">Categories</h2>

        <div className="flex flex-col gap-4 text-stone-200">
          <Link href="/products" className="hover:text-rose-400">
            All Clothing
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={{
                pathname: "/products", // /products?category=Jackets
                query: { category },
              }}
              className="hover:text-rose-400"
            >
              {category}
            </Link>
          ))}
        </div>
      </aside>

      <section className="min-w-0">{children}</section>
    </div>
  );
}
