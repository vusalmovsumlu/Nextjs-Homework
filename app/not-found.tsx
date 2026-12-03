import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="flex min-h-[60vh] flex-col
                        items-center justify-center gap-5">

            <h1 className="text-8xl font-bold text-rose-500">
                404
            </h1>

            <h2 className="text-3xl font-semibold">
                Page Not Found
            </h2>

            <p className="text-stone-400">
                The page you are looking for does not exist.
            </p>

            <Link
                href="/"
                className="rounded-lg bg-rose-600 px-6 py-3 text-white hover:bg-rose-500"
            >
                Go Home
            </Link>
        </div>
    );
}