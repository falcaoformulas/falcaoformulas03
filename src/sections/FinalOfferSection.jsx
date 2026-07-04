import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const OFFER_DURATION = 2.5 * 60 * 60 * 1000;

const calc = (endTime) => {
  const diff = Math.max(0, endTime - Date.now());
  const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  return { hours, minutes, seconds };
};

const FinalOfferSection = () => {
  const [endTime] = useState(() => Date.now() + OFFER_DURATION);
  const [time, setTime] = useState(() => calc(Date.now() + OFFER_DURATION));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(calc(endTime));
    }, 1000);

    return () => clearInterval(id);
  }, [endTime]);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.18),transparent_30%),linear-gradient(180deg,#09111f_0%,#05080f_100%)]">
      <style>{`
        @keyframes gradientMoveButton {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-final-button {
          background: linear-gradient(270deg, #ffd36b, #ff9f1c, #ff6b00, #ff3d2e, #ff006e, #ffd36b);
          background-size: 300% 300%;
          animation: gradientMoveButton 4s ease infinite;
        }
      `}</style>

      <div className="absolute inset-0 opacity-70 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)] animate-[shimmer_6s_linear_infinite]" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border border-red-400/30 bg-red-500/10 text-red-200 font-semibold text-sm shadow-lg">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          ÚLTIMAS VAGAS COM PREÇO PROMOCIONAL
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
          Não perca essa{" "}
          <span className="bg-gradient-to-r from-red-300 via-orange-300 to-yellow-200 bg-clip-text text-transparent">
            última chance
          </span>
        </h2>

        <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Faltam poucas horas para essa condição especial sair do ar. Garanta agora seu acesso e comece hoje mesmo.
        </p>

        <div className="mb-10">
          <p className="text-slate-300 text-sm mb-4">Esta oferta expira em</p>
          <div className="flex items-center justify-center gap-3 md:gap-4 flex-wrap">
            {[
              ["Horas", time.hours],
              ["Min", time.minutes],
              ["Seg", time.seconds],
            ].map(([label, value]) => (
              <div key={label} className="text-center">
                <div className="min-w-[86px] md:min-w-[110px] px-5 py-4 rounded-2xl bg-gradient-to-b from-red-500 to-red-700 text-white font-black text-3xl md:text-4xl shadow-[0_20px_45px_rgba(239,68,68,0.32)] animate-pulse border border-white/10">
                  {value}
                </div>
                <span className="text-slate-400 text-xs mt-2 block uppercase tracking-[0.2em]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <a
          href="https://go.hotmart.com/X104702363V"
          target="_blank"
          rel="noopener noreferrer"
          className="animated-final-button inline-flex items-center justify-center gap-2 text-white font-black text-lg md:text-xl px-8 py-5 rounded-2xl border-2 border-white/20 shadow-[0_22px_60px_rgba(255,90,0,0.45)] hover:scale-[1.04] transition-all duration-300 relative overflow-hidden group"
        >
          <span className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12" />
          <span className="relative">⚡ COMPRAR AGORA</span>
          <ArrowRight size={18} className="relative" />
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-slate-300 text-sm">
          <span>Compra 100% segura</span>
          <span>Garantia de 7 dias</span>
          <span>Acesso imediato</span>
        </div>
      </div>
    </section>
  );
};

export default FinalOfferSection;