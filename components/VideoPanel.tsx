export default function VideoPanel() {
  return (
    <div className="col-span-2 h-[700px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">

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