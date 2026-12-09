import Image from "next/image";

export default function QrPanel() {
  return (
    <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-4xl font-bold">
            Оставьте отзыв
          </p>

          <p className="text-zinc-400 text-lg mt-2">
            Отсканируйте QR-код и напишите нам пару слов.
          </p>

          <div className="mt-6 space-y-2">

            <p className="text-green-400 font-semibold">
              ✓ Через Telegram
            </p>

            <p className="text-green-400 font-semibold">
              ✓ Меньше 30 секунд
            </p>

            <p className="text-green-400 font-semibold">
              ✓ Отзыв сразу появится на экране
            </p>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-5 shadow-2xl">

          <Image
            src="/images/qr.png"
            alt="QR"
            width={220}
            height={220}
          />

        </div>

      </div>

    </div>
  );
}