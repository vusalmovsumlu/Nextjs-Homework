import Link from "next/link";

export default function ProductNotFound() {
    return (
        <div className="py-20 text-center">

            <p className="text-7xl">🛍️</p>

            <h1 className="mt-5 text-3xl font-bold">
                Item Not Found
            </h1>

            <p className="my-5 text-stone-400">
                This clothing item does not exist or is currently unavailable.
            </p>

            <Link
                href="/products"
                className="rounded-lg bg-rose-600 px-6 py-3 text-white hover:bg-rose-500"
            >
                Back to Collection
            </Link>
        </div>
    );
}
 