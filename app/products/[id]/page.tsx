import BackButton from "@/components/BackButton";
import LikeButton from "@/components/LikeButton";
import ProductReviews from "@/components/ProductReviews";
import { getProductById } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <BackButton />

        <Link href="/products" className="text-rose-400 hover:underline">
          All Clothing
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 text-stone-400">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-rose-400">{product.category}</p>

          <h1 className="mt-3 text-4xl font-bold">{product.name}</h1>

          <p className="mt-5 text-3xl font-bold">${product.price}</p>

          <p className="my-6 text-stone-400">{product.description}</p>

          <LikeButton />
        </div>
      </div>

      <ProductReviews />
    </section>
  );
}
