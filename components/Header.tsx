import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center gap-4">
      <Image
  src="/images/logo.png"
  alt="Hudson"
  width={70}
  height={70}
  priority
  unoptimized
/>

      <div>
        <h1 className="text-5xl font-bold tracking-wide">
          HUDSON LIVE
        </h1>

        <p className="text-zinc-400 text-lg">
          Отзывы гостей в реальном времени
        </p>
      </div>
    </header>
  );
}