export default function VideoPanel() {
  return (
    <div className="col-span-2 h-[700px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-green-900/20">

      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hudson.mp4" type="video/mp4" />
      </video>

    </div>
  );
}