export default function VideoPanel() {
  return (
    <div className="relative h-[700px] overflow-hidden rounded-3xl border border-emerald-500/20 bg-black shadow-[0_0_60px_rgba(0,255,120,.15)]">

      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hudson.mp4" type="video/mp4" />
      </video>

      {/* Затемнение */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

      {/* Зеленая рамка */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-emerald-400/20" />

      {/* LIVE */}
      <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-emerald-500/30 bg-black/60 px-5 py-3 backdrop-blur-md">

        <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse"></div>

        <span className="font-bold tracking-[4px] text-white">
          LIVE
        </span>

      </div>

      {/* Логотип поверх видео */}
      <div className="absolute bottom-8 right-8 rounded-2xl bg-black/40 px-5 py-3 backdrop-blur-md border border-white/10">

        <p className="text-2xl font-bold tracking-[5px] text-white">
          HUDSON
        </p>

        <p className="text-sm tracking-[6px] text-emerald-400">
          LIVE
        </p>

      </div>

    </div>
  );
}