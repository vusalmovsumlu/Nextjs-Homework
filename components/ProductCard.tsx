import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import LikeButton from "./LikeButton";

interface Props {
    product: Product;
}

export default function ProductCard({ product }: Props) {
    return (
        <article className="group rounded-2xl bg-stone-800 p-5">

            <Link href={`/products/${product.id}`}>
                <div className="relative h-56 overflow-hidden rounded-xl bg-stone-700">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
            </Link>

            <p className="mt-4 text-sm text-rose-400">
                {product.category}
            </p>

            <h2 className="mt-2 text-xl font-bold text-white">
                {product.name}
            </h2>

            <p className="mt-3 text-2xl font-bold text-white">
                ${product.price}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
                <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg bg-rose-600 px-4 py-2 text-white hover:bg-rose-500"
                >
                    View Details
                </Link>

                <LikeButton />
            </div>

        </article>
    );
}