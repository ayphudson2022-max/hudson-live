export default function VideoPanel() {
  return (
    <div className="relative h-[700px] overflow-hidden rounded-3xl border border-emerald-500/20 bg-black shadow-2xl shadow-emerald-900/30">

      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hudson.mp4" type="video/mp4" />
      </video>

      {/* Затемнение сверху */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* Неоновое свечение */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-emerald-400/20" />

      {/* Надпись LIVE */}
      <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 backdrop-blur-md">

        <span className="h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>

        <span className="text-sm font-bold tracking-[3px] text-white">
          LIVE
        </span>

      </div>

    </div>
  );
}