import Header from "@/components/Header";
import VideoPanel from "@/components/VideoPanel";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Фон */}
      <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-[#0d5b39]/20 blur-[220px]" />
      <div className="absolute bottom-0 right-0 h-[700px] w-[700px] rounded-full bg-[#0f6b42]/10 blur-[260px]" />

      <div className="relative z-10 p-8">
        <Header />

        <div className="mt-8 grid grid-cols-5 gap-6 items-start">

          {/* Видео */}
          <div className="col-span-3">
            <VideoPanel />
          </div>

          {/* Правая панель */}
          <div className="col-span-2">
            <Reviews />
          </div>

        </div>
      </div>
    </main>
  );
}