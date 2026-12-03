"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="rounded-lg bg-stone-700 px-4 py-2 text-white hover:bg-stone-600"
    >
      + Go Back
    </button>
  );
}
