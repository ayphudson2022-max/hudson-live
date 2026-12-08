"use client";

import { useEffect, useState } from "react";

const data = [
  {
    name: "Никита",
    text: "Лучший бар в Павлодаре 🔥",
    stars: "★★★★★",
  },
  {
    name: "Алина",
    text: "Очень уютная атмосфера ❤️",
    stars: "★★★★★",
  },
  {
    name: "Гость",
    text: "Кухня и коктейли просто огонь!",
    stars: "★★★★★",
  },
  {
    name: "Артур",
    text: "Вернусь сюда ещё не один раз 💚",
    stars: "★★★★★",
  },
  {
    name: "Екатерина",
    text: "Обслуживание на высшем уровне!",
    stars: "★★★★★",
  },
  {
    name: "Дмитрий",
    text: "Атмосфера просто космос 🚀",
    stars: "★★★★★",
  },
];

export default function Reviews() {
  const [reviews, setReviews] = useState(data);

  useEffect(() => {
    const interval = setInterval(() => {
      setReviews((prev) => {
        const copy = [...prev];
        const first = copy.shift();
        if (first) copy.push(first);
        return copy;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[700px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 overflow-hidden">

      <h2 className="text-4xl font-bold">
        Отзывы гостей
      </h2>

      <p className="text-zinc-400 mb-6">
        Обновляются в режиме LIVE
      </p>

      <div className="space-y-4 transition-all duration-700">

        {reviews.map((review, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white/10 border border-white/10 p-5 hover:bg-white/15 transition-all"
          >
            <p className="text-green-400">
              {review.stars}
            </p>

            <h3 className="font-bold text-xl mt-2">
              {review.name}
            </h3>

            <p className="text-zinc-300 mt-2">
              {review.text}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}