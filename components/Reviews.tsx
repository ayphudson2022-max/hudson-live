"use client";

import { useEffect, useState } from "react";

const data = [
  {
    name: "Никита",
    text: "Лучший бар в Павлодаре 🔥",
    time: "2 минуты назад",
  },
  {
    name: "Алина",
    text: "Очень уютная атмосфера ❤️",
    time: "5 минут назад",
  },
  {
    name: "Гость",
    text: "Кухня и коктейли просто огонь!",
    time: "9 минут назад",
  },
  {
    name: "Артур",
    text: "Вернусь сюда ещё не один раз 💚",
    time: "12 минут назад",
  },
  {
    name: "Екатерина",
    text: "Обслуживание на высшем уровне!",
    time: "18 минут назад",
  },
  {
    name: "Дмитрий",
    text: "Атмосфера просто космос 🚀",
    time: "25 минут назад",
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
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[700px] rounded-3xl border border-emerald-500/20 bg-white/5 backdrop-blur-xl p-6 shadow-2xl shadow-emerald-900/20 overflow-hidden">

      <div className="mb-6">

        <h2 className="text-4xl font-bold">
          💬 Отзывы гостей
        </h2>

        <p className="text-emerald-400 mt-2">
          Обновляются в режиме LIVE
        </p>

      </div>

      <div className="space-y-4">

        {reviews.map((review, index) => (

          <div
            key={index}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 backdrop-blur-xl transition-all duration-500 hover:scale-[1.02] hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-900/20"
          >

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-xl">
                  👤
                </div>

                <div>

                  <h3 className="font-bold text-xl">
                    {review.name}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {review.time}
                  </p>

                </div>

              </div>

              <p className="text-yellow-400 text-lg">
                ★★★★★
              </p>

            </div>

            <p className="mt-4 text-zinc-300 leading-7">
              {review.text}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}