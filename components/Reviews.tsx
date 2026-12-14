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

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 h-full flex flex-col">

      <h2 className="text-3xl font-bold text-center mb-5">
        ⭐ Отзывы гостей
      </h2>

      <div className="relative h-[300px] overflow-hidden">

        {reviews.length === 0 ? (
          <p className="text-center text-zinc-400">
            Пока нет отзывов
          </p>
        ) : (
          <div className="animate-scroll space-y-3">

            {[...reviews, ...reviews].map((review, index) => (

              <div
                key={index}
                className="rounded-xl border border-white/10 bg-black/30 backdrop-blur-md p-4"
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-bold text-lg text-white">
                    {review.name}
                  </h3>

                  <span className="text-yellow-400">
                    {review.stars}
                  </span>

                </div>

                <p className="text-zinc-300 mt-2 text-sm line-clamp-2">
                  {review.review}
                </p>

              </div>

            ))}

          </div>
        )}

      </div>

      <div className="border-t border-white/10 my-5"></div>

      <h3 className="text-2xl font-bold text-center">
        ❤️ Оставьте отзыв
      </h3>

      <p className="text-center text-zinc-400 text-sm mt-2">
        Отсканируйте QR-код
      </p>

      <div className="flex justify-center mt-4">

        <Image
          src="/images/qr-review.jpg"
          alt="QR"
          width={180}
          height={180}
          className="rounded-2xl shadow-xl"
          priority
        />

      </div>

      <p className="text-center text-green-400 font-semibold mt-4">
        🎁 Получите подарок
      </p>

    </div>
  );
}