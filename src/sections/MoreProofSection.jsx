import React, { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

const videos = ["prova-4.mp4", "prova-5.mp4", "prova-6.mp4"];

const MoreProofSection = () => {
  const videoRefs = useRef([]);
  const [playing, setPlaying] = useState([false, false, false]);

  const handlePlay = (index) => {
    const video = videoRefs.current[index];
    if (!video) return;

    if (video.paused) {
      video.muted = false;
      video.play().catch(() => {});
      setPlaying((prev) => prev.map((item, i) => (i === index ? true : item)));
    } else {
      video.pause();
      setPlaying((prev) => prev.map((item, i) => (i === index ? false : item)));
    }
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_bottom,rgba(236,72,153,0.10),transparent_35%),linear-gradient(180deg,#0a1320_0%,#060b12_100%)]">
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />

      <style>{`
        @keyframes hotGradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hot-title {
          background: linear-gradient(270deg, #ffcc70, #ff8a00, #ff4d00, #ff0066, #ffcc70);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: hotGradientMove 3s ease infinite;
          filter: drop-shadow(0 0 18px rgba(255, 120, 0, 0.25));
        }

        .glass-play {
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          background: rgba(255,255,255,0.14);
          border: none;
          box-shadow: 0 10px 30px rgba(0,0,0,0.28);
          transition: all 0.3s ease;
        }

        .video-card:hover .glass-play {
          transform: scale(1.05);
          box-shadow: 0 16px 40px rgba(0,0,0,0.35);
        }

        .video-card:hover .video-overlay {
          opacity: 1;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-10 leading-tight">
          <span className="hot-title">
            Quem vê essas provas sente vontade de comprar na hora
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <div
              key={video}
              className="video-card relative rounded-2xl overflow-hidden bg-black shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                preload="metadata"
                className="w-full aspect-[9/16] object-cover bg-black"
                controls={playing[index]}
              >
                <source src={`/videos/${video}#t=0.1`} type="video/mp4" />
              </video>

              {!playing[index] && (
                <button
                  onClick={() => handlePlay(index)}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/20"
                >
                  <div className="glass-play flex items-center justify-center w-20 h-20 rounded-full text-white text-2xl">
                    <FaPlay className="ml-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]" />
                  </div>
                </button>
              )}

              {playing[index] && (
                <button
                  onClick={() => handlePlay(index)}
                  className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-white text-sm font-bold backdrop-blur-md hover:bg-black/80 transition-colors duration-300"
                >
                  <FaPause /> Pausar vídeo
                </button>
              )}

              {!playing[index] && (
                <div className="video-overlay absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreProofSection;