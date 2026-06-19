import React from "react";
import { ArrowRight } from "lucide-react";

const SpecialOfferSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),linear-gradient(180deg,#08162f_0%,#0b1220_100%)]">
      <div className="absolute inset-0 opacity-60 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.06)_50%,transparent_100%)] animate-[shimmer_7s_linear_infinite]" />
      <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
        <span className="inline-block bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-400 text-white font-black text-sm px-4 py-1.5 rounded-full mb-4 shadow-lg shadow-fuchsia-500/30">
          💰 OFERTA ESPECIAL
        </span>

        <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
          Aproveite antes que o preço volte ao normal
        </h2>

        <div className="mt-8 max-w-2xl mx-auto rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-md shadow-2xl">
          <p className="text-slate-300 line-through text-lg mb-2">De R$ 5.990,00</p>
          <p className="text-5xl md:text-6xl font-black text-cyan-300 mb-2">R$ 59,90</p>
          <p className="text-slate-400 text-sm mb-8">Pagamento único · Acesso imediato</p>

          <a
            href="https://go.hotmart.com/V106381270U"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 text-white font-black text-lg md:text-xl px-8 py-5 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:scale-[1.04] animate-pulse-button"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-rose-500 via-orange-500 to-yellow-400 bg-[length:200%_200%] animate-gradient-move" />
            <span className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute inset-0 border border-white/20 rounded-2xl" />
            <span className="relative z-10 flex items-center gap-2">
              🔥 QUERO APROVEITAR AGORA
              <ArrowRight size={18} />
            </span>
          </a>

          <p className="mt-5 text-slate-400 text-xs">Garantia de 7 dias ou seu dinheiro de volta.</p>
        </div>
      </div>
    </section>
  );
};

export default SpecialOfferSection;