"use client";

import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Review {
  id: string;
  name: string;
  review: string;
  stars: string;
  approved: boolean;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, "reviews"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Review, "id">),
        }))
        .filter((review) => review.approved);

      setReviews(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="w-full py-10">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">
        ⭐ Отзывы гостей
      </h2>

      <div className="space-y-5">
        {reviews.length === 0 ? (
          <p className="text-center text-gray-400">
            Пока нет отзывов
          </p>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-white/10 bg-black/40 p-6"
            >
              <div className="flex justify-between mb-3">
                <h3 className="text-xl font-bold text-white">
                  {review.name}
                </h3>

                <span className="text-yellow-400 text-xl">
                  {review.stars}
                </span>
              </div>

              <p className="text-gray-200">
                {review.review}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}