"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-6 shadow-2xl">

      {/* Логотип */}
      <div className="flex items-center gap-5">

        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-emerald-500 blur-2xl opacity-40" />

          <Image
            src="/images/logo.png"
            alt="Hudson"
            width={85}
            height={85}
            priority
            unoptimized
            className="relative z-10"
          />
        </div>

        <div>
          <h1 className="text-5xl font-black tracking-[8px] text-white">
            HUDSON
          </h1>

          <p className="text-xl tracking-[6px] text-emerald-400 font-semibold mt-1">
            LIVE
          </p>
        </div>

      </div>

      {/* Правая часть */}
      <div className="flex items-center gap-8">

        <div className="flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-3">

          <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-emerald-300 font-bold tracking-[3px]">
            LIVE
          </span>

        </div>

        <div className="text-right">

          <p className="text-4xl font-bold">
            {time}
          </p>

          <p className="text-zinc-400 text-lg">
            Павлодар • Hudson
          </p>

        </div>

      </div>

    </header>
  );
}