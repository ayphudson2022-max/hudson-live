import Image from "next/image";

export default function QrPanel() {
  return (
    <section className="mt-5">
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4">

        <h2 className="text-2xl font-bold text-center text-white">
          ❤️ Оставьте отзыв
        </h2>

        <p className="text-center text-zinc-400 text-xs mt-1">
          Отсканируйте QR и получите подарок
        </p>

        <div className="flex justify-center mt-4">
          <Image
            src="/images/qr-review.png"
            alt="QR"
            width={170}
            height={170}
            priority
            className="rounded-2xl shadow-xl border border-white/10"
          />
        </div>

      </div>
    </section>
  );
}