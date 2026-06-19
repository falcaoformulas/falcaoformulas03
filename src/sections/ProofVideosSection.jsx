import React, { useRef, useState } from "react";
import { FaVideo, FaPlay, FaPause } from "react-icons/fa";

const videos = ["prova-1.mp4", "prova-3.mp4", "prova-2.mp4"];

const ProofVideosSection = () => {
  const videoRefs = useRef([]);
  const [playing, setPlaying] = useState([false, false, false]);

  const toggleVideo = (index) => {
    const currentVideo = videoRefs.current[index];
    if (!currentVideo) return;

    if (currentVideo.paused) {
      currentVideo.muted = false;
      currentVideo.play().catch(() => {});
      setPlaying((prev) => prev.map((item, i) => (i === index ? true : item)));
    } else {
      currentVideo.pause();
      setPlaying((prev) => prev.map((item, i) => (i === index ? false : item)));
    }
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,#08111d_0%,#0b1422_100%)]">
      <div className="absolute top-10 left-10 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-cyan-200 font-black text-sm shadow-lg shadow-cyan-500/20 backdrop-blur-md">
            <FaVideo /> ASSISTA E ENTENDA POR QUE ESTÃO COMPRANDO
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-black text-white">
            Veja alguns{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              resultados na prática
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <div
              key={video}
              className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.01]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.10),rgba(59,130,246,0.08),rgba(236,72,153,0.08))] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="absolute top-3 left-3 z-10 rounded-full bg-black/50 px-3 py-1 text-white text-xs font-bold backdrop-blur-md">
                #{index + 1}
              </div>

              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={`/videos/${video}#t=0.1`}
                muted
                loop
                playsInline
                preload="metadata"
                controls={playing[index]}
                className="relative w-full aspect-[9/16] object-cover bg-black"
              />

              {!playing[index] && (
                <button
                  onClick={() => toggleVideo(index)}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px]"
                >
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/20 border border-white/30 text-white text-2xl shadow-[0_0_30px_rgba(255,255,255,0.18)] animate-pulse">
                    <FaPlay className="ml-1" />
                  </div>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-white text-sm font-bold border border-white/10">
                    Clique para assistir com áudio
                  </div>
                </button>
              )}

              {playing[index] && (
                <button
                  onClick={() => toggleVideo(index)}
                  className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-white text-sm font-bold border border-white/10 backdrop-blur-md hover:bg-black/80 transition-colors duration-300"
                >
                  <FaPause /> Pausar vídeo
                </button>
              )}

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofVideosSection;