"use client";

import Link from "next/link";

interface ErrorProps {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}

export default function ProductsError({
    error,
    reset,
}: ErrorProps) {
    return (
        <div className="rounded-2xl border border-amber-500/30
                        bg-stone-800 p-10 text-center">

            <h1 className="text-3xl font-bold text-amber-400">
                Something went wrong!
            </h1>

            <p className="my-5 text-stone-400">
                We could not load the requested content.
            </p>

            {error.digest && (
                <p className="mb-4 text-sm text-stone-500">
                    Reference: {error.digest}
                </p>
            )}

            <div className="flex flex-wrap justify-center gap-4">
                <button
                    onClick={() => reset()}
                    className="rounded-lg bg-rose-600 px-5 py-3 text-white hover:bg-rose-500"
                >
                    Try Again
                </button>

                <Link
                    href="/"
                    className="rounded-lg bg-stone-700 px-5 py-3 text-white hover:bg-stone-600"
                >
                    Go Home
                </Link>
            </div>

        </div>
    );
}