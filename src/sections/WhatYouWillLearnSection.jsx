import React from "react";
import { ArrowRight } from "lucide-react";

const itens = [
  "Detergente",
  "Desinfetante",
  "Sabão geleia",
  "Cloro puro",
  "Lava roupas",
  "Amaciante",
  "Sabonete cremoso",
  "Alvejante",
  "Limpa vidro",
  "Multiuso",
  "Água sanitária",
];

const WhatYouWillLearnSection = () => {
  return (
    <section
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(6,182,212,0.15), transparent 60%), linear-gradient(180deg, #05101f 0%, #0a0f1e 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.6) 0%, rgba(99,102,241,0.3) 60%, transparent 100%)",
        }}
      />

      <style>{`
        @keyframes shimmer-card {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes badge-glow {
          0%, 100% { box-shadow: 0 0 12px rgba(34,211,238,0.4); }
          50% { box-shadow: 0 0 24px rgba(34,211,238,0.7), 0 0 40px rgba(99,102,241,0.3); }
        }

        @keyframes img-float {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .item-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          transition: all 0.3s ease;
          min-height: 72px;
        }

        .item-card:hover {
          border-color: rgba(34,211,238,0.4);
          background: rgba(34,211,238,0.06);
          box-shadow: 0 0 20px rgba(34,211,238,0.12), 0 8px 24px rgba(0,0,0,0.3);
          transform: translateY(-3px) scale(1.02);
        }

        .shimmer-badge {
          background: linear-gradient(90deg, #22d3ee, #818cf8, #e879f9, #22d3ee);
          background-size: 300% auto;
          animation: shimmer-card 3s linear infinite, badge-glow 2s ease-in-out infinite;
        }

        .product-img {
          animation: img-float 5s ease-in-out infinite;
          filter: drop-shadow(0 24px 48px rgba(0,0,0,0.5)) drop-shadow(0 0 60px rgba(34,211,238,0.15));
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="shimmer-badge inline-block text-white font-black text-xs px-5 py-2 rounded-full mb-6 uppercase tracking-widest">
              🚀 TODAS AS FÓRMULAS INCLUSAS
            </span>

            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight tracking-tight">
              Completo
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {itens.map((item) => (
                <div
                  key={item}
                  className="item-card rounded-2xl p-4 flex items-center justify-center text-center"
                >
                  <span
                    className="font-semibold text-white text-sm leading-tight break-words"
                    style={{ wordBreak: "break-word" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center lg:text-left">
              <a
                href="https://go.hotmart.com/V106381270U"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 text-white font-black text-lg md:text-xl px-8 py-5 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:scale-[1.06] hover:shadow-[0_0_50px_rgba(236,72,153,0.55)]"
              >
                <span className="absolute inset-0 rounded-2xl bg-[linear-gradient(270deg,#22d3ee,#3b82f6,#8b5cf6,#ec4899,#f59e0b,#22d3ee)] bg-[length:400%_400%] animate-[gradientMove_2.5s_ease_infinite]" />
                <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/15" />
                <span className="absolute inset-0 rounded-2xl border border-white/20" />
                <span className="relative z-10 flex items-center gap-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                  ⚡ QUERO APROVEITAR AGORA
                  <ArrowRight size={18} />
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center items-center relative">
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(99,102,241,0.2) 50%, transparent 75%)",
              }}
            />
            <img
              src="/images/03.png"
              alt="Pacote completo de produtos"
              className="product-img relative w-full max-w-[480px] object-contain rounded-[2.5rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouWillLearnSection;