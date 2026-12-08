"use client";

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-between mb-6">

      <div className="flex items-center gap-3">

        <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>

        <p className="text-green-400 font-semibold tracking-widest">
          LIVE
        </p>

      </div>

      <p className="text-zinc-400 text-xl">
        {time}
      </p>

    </div>
  );
}