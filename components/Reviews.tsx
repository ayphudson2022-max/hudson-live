"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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

  const list = [...reviews, ...reviews];

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 h-full">

      <h2 className="text-4xl font-bold text-center mb-6">
        ⭐ Отзывы гостей
      </h2>

      <div className="h-[450px] overflow-hidden">

        <div className="reviews-scroll space-y-4">

          {list.length === 0 ? (
            <p className="text-center text-gray-400">
              Пока нет отзывов
            </p>
          ) : (
            list.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="rounded-2xl bg-black/40 border border-white/10 p-4"
              >
                <div className="flex justify-between items-center mb-2">

                  <h3 className="text-2xl font-bold text-white">
                    {review.name}
                  </h3>

                  <span className="text-yellow-400 text-2xl">
                    {review.stars}
                  </span>

                </div>

                <p className="text-lg text-gray-200">
                  {review.review}
                </p>

              </div>
            ))
          )}

        </div>

      </div>

      <div className="mt-6 border-t border-white/10 pt-6">

        <h3 className="text-3xl font-bold text-center">
          ❤️ Оставьте отзыв
        </h3>

        <p className="text-center text-gray-400 mt-2 mb-5">
          Отсканируйте QR и получите подарок
        </p>

        <div className="flex justify-center">

          <Image
            src="/images/qr-review.jpg"
            alt="QR"
            width={240}
            height={240}
            className="rounded-3xl shadow-2xl"
            priority
          />

        </div>

      </div>

    </section>
  );
}