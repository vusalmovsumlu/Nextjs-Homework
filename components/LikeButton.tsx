"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setLiked((prev) => !prev)}
      className={`rounded-lg px-4 py-2 text-white ${
        liked ? "bg-rose-300" : "bg-stone-700 hover:bg-stone-600"
      }`}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}
