"use client";

import { useState } from "react";

interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  score: number;
}

const initialReviews: Review[] = [
  {
    id: 1,
    author: "Aysel",
    rating: 5,
    comment: "Great quality and comfortable fit!",
    score: 3,
  },
  {
    id: 2,
    author: "Murad",
    rating: 4,
    comment: "Nice fabric and clean stitching.",
    score: 1,
  },
];

export default function ProductReviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!author.trim() || !comment.trim()) {
      return;
    }

    const newReview: Review = {
      id: Date.now(),
      author,
      rating,
      comment,
      score: 0,
    };

    setReviews([newReview, ...reviews]);
    setAuthor("");
    setRating(5);
    setComment("");
  }

  function changeScore(id: number, amount: number) {
    setReviews(
      reviews.map((review) =>
        review.id === id
          ? { ...review, score: review.score + amount }
          : review
      )
    );
  }

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <section className="mt-10 space-y-6 border-t border-stone-700 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Reviews ({reviews.length})</h2>
        <p className="rounded-lg bg-stone-800 px-4 py-2 text-amber-400">
          ★ {average} / 5
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl bg-stone-800 p-5 text-white"
      >
        <h3 className="text-lg font-semibold">Add a Comment</h3>

        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-lg bg-stone-900 p-3"
        />

        <div className="flex items-center gap-2">
          <span className="text-sm text-stone-300">Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`text-2xl ${
                star <= rating ? "text-amber-400" : "text-stone-600"
              }`}
            >
              ★
            </button>
          ))}
          <span className="text-sm text-stone-400">{rating}/5</span>
        </div>

        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your comment..."
          className="w-full rounded-lg bg-stone-900 p-3"
        />

        <button
          type="submit"
          className="rounded-lg bg-rose-600 px-5 py-2 font-semibold text-white hover:bg-rose-500"
        >
          Send Comment
        </button>
      </form>

      <div className="space-y-4">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl bg-stone-800 p-5 text-white"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold">{review.author}</h4>
              <p className="text-amber-400">
                {"★".repeat(review.rating)} ({review.rating}/5)
              </p>
            </div>

            <p className="mt-2 text-stone-300">{review.comment}</p>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => changeScore(review.id, 1)}
                className="rounded-lg bg-stone-700 px-3 py-1 hover:bg-rose-600"
              >
                +1
              </button>

              <button
                type="button"
                onClick={() => changeScore(review.id, -1)}
                className="rounded-lg bg-stone-700 px-3 py-1 hover:bg-stone-600"
              >
                -1
              </button>

              <span className="text-sm text-stone-300">
                Score: {review.score}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
