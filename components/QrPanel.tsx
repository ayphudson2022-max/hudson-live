import Image from "next/image";

export default function QrPanel() {
  return (
    <section className="mt-10">
      <div className="mx-auto w-fit rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

        <h2 className="text-5xl font-bold text-white text-center">
          Оставьте отзыв ❤️
        </h2>

        <p className="text-center text-zinc-400 text-xl mt-4">
          Отсканируйте QR-код и поделитесь впечатлениями.
        </p>

        <div className="flex justify-center mt-10">
          <Image
            src="/images/qr-review.jpg"
            alt="Hudson Review QR"
            width={700}
            height={700}
            className="rounded-3xl shadow-2xl"
            priority
          />
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10 text-center">

          <div>
            <p className="text-4xl">📱</p>
            <p className="text-white font-semibold mt-2">
              Сканируйте QR
            </p>
          </div>

          <div>
            <p className="text-4xl">⭐</p>
            <p className="text-white font-semibold mt-2">
              Оставьте отзыв
            </p>
          </div>

          <div>
            <p className="text-4xl">❤️</p>
            <p className="text-white font-semibold mt-2">
              Помогите нам стать лучше
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}