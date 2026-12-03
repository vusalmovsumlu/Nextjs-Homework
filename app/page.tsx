import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden rounded-3xl px-6 py-24 text-center">
      <Image
        src="/images/hero-bg.jpg"
        alt="StyleStore boutique collection"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/60 to-stone-950/80" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <span className="inline-block rounded-full border border-rose-400/30 bg-rose-500/20 px-4 py-2 text-sm font-medium text-rose-300 backdrop-blur-sm">
          New Season Fashion Collection
        </span>

        <h1 className="mt-8 text-5xl font-bold tracking-tight text-white sm:text-6xl">
          Discover Your Everyday Style
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-lg text-stone-200">
          Explore jackets, tops, footwear, and timeless accessories curated for
          every wardrobe.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-block rounded-xl bg-rose-600 px-8 py-4 font-semibold text-white shadow-lg shadow-rose-950/40 transition hover:bg-rose-500"
        >
          Explore Collection
        </Link>
      </div>
    </section>
  );
}
