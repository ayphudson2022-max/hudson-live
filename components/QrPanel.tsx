export default function QrPanel() {
  return (
    <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

      <h2 className="text-3xl font-bold mb-4">
        Оставить отзыв
      </h2>

      <div className="flex items-center gap-6">

        <div className="w-40 h-40 rounded-2xl bg-white flex items-center justify-center">

          <span className="text-black font-bold">
            QR
          </span>

        </div>

        <div>

          <p className="text-zinc-300 text-lg">
            Наведите камеру телефона
          </p>

          <p className="text-green-400 mt-2 font-semibold">
            Telegram Bot
          </p>

          <p className="text-zinc-500 mt-1">
            После отправки отзыв появится
            на экране автоматически.
          </p>

        </div>

      </div>

    </div>
  );
}