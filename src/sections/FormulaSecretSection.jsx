import React from "react";
import { MessageCircle } from "lucide-react";

const FormulaSecretSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),linear-gradient(135deg,#08162f_0%,#0f172a_100%)]">
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center relative">
            <div className="absolute -inset-6 bg-cyan-400/20 rounded-3xl blur-2xl animate-pulse" />
            <div className="relative p-4 rounded-[2rem] bg-white/10 border border-white/10 shadow-2xl backdrop-blur-md">
              <img
                src="/images/lava-roupas-falcao-Df6iuAYI.png"
                alt="Lava Roupas Falcão"
                className="rounded-[1.5rem] shadow-2xl max-w-sm w-full object-cover"
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <span className="inline-block bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-400 text-white font-black text-sm px-4 py-1.5 rounded-full mb-4 shadow-lg shadow-fuchsia-500/30">
              OFERTA PREMIUM
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              Fórmula Secreta do Lava Roupas{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Alta Qualidade
              </span>
            </h2>

            <p className="text-slate-300 text-lg mb-2">O mais vendido.</p>
            <p className="text-slate-400 line-through text-lg mb-1">De R$ 6.000,00</p>
            <p className="text-5xl font-black text-cyan-300 mb-6">R$ 1.990,00</p>

            <a
              href="https://wa.me/5579998238811?text=Olá%2C%20tenho%20interesse%20na%20Fórmula%20Secreta%20do%20Lava%20Roupas%20Alta%20Qualidade."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white font-black text-lg px-10 py-5 rounded-2xl relative overflow-hidden group transition-transform duration-300 hover:scale-[1.03] animate-pulse-button"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 via-cyan-500 to-emerald-400 bg-[length:200%_200%] animate-gradient-move" />
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 border border-white/20 rounded-2xl" />
              <MessageCircle size={20} className="relative z-10" />
              <span className="relative z-10">Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormulaSecretSection;