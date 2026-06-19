import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const produtos = [
  {
    img: "/images/01.webp",
    alt: "Aprenda a fazer Desinfetante de 5L - Videoaula completa",
    href: "https://go.hotmart.com/B106340324M",
    cta: "QUERO ESSA RECEITA",
    glow: "rgba(34,211,238,0.45)",
    badge: null,
  },
  {
    img: "/images/02.webp",
    alt: "Aprenda a fazer Aromatizante de Ambiente 500ml - Videoaula completa",
    href: "https://go.hotmart.com/B106340345P",
    cta: "QUERO ESSA RECEITA",
    glow: "rgba(217,70,239,0.45)",
    badge: null,
  },
  {
    img: "/images/03.png",
    alt: "Combo Completo - Receitas de Produtos de Limpeza",
    href: "https://go.hotmart.com/V106381270U",
    cta: "QUERO O COMBO COMPLETO",
    glow: "rgba(59,130,246,0.45)",
    badge: "⭐ MAIS VENDIDO",
  },
  {
    img: "/images/04.png",
    alt: "Combo 6 Receitas de Produtos de Limpeza",
    href: "https://go.hotmart.com/C106381274L",
    cta: "QUERO O COMBO 6",
    glow: "rgba(16,185,129,0.45)",
    badge: "🔥 MELHOR CUSTO",
  },
];

const ProductsShowcaseSection = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_40%),linear-gradient(180deg,#08162f_0%,#0b1220_100%)]">
      <div className="absolute top-10 left-6 w-80 h-80 bg-cyan-400/15 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-6 w-96 h-96 bg-fuchsia-500/15 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 text-white font-black text-sm md:text-base px-5 py-2 rounded-full mb-6 shadow-lg shadow-cyan-500/30">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            🔥 ESCOLHA SUA RECEITA
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
            Comece hoje a fazer seus próprios{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300 bg-clip-text text-transparent">
              produtos de limpeza
            </span>
          </h2>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Receitas completas, passo a passo, com ingredientes simples e
            baratos. Faça para usar em casa{" "}
            <strong className="text-cyan-300">ou para vender e lucrar todo mês.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {produtos.map((produto, i) => (
            <motion.div
              key={produto.img}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col rounded-3xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-2xl hover:border-white/25 transition-all duration-300"
              style={{ boxShadow: `0 20px 50px rgba(0,0,0,0.35)` }}
            >
              {produto.badge && (
                <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-black text-xs px-3 py-1.5 rounded-full shadow-lg animate-[pulse_2s_ease-in-out_infinite]">
                  {produto.badge}
                </span>
              )}

              <a
                href={produto.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 80px ${produto.glow}` }}
                />
                <img
                  src={produto.img}
                  alt={produto.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </a>

              <div className="p-5 md:p-6 mt-auto">
                <a
                  href={produto.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animated-cta inline-flex w-full items-center justify-center gap-2 text-white font-black text-base md:text-lg px-6 py-4 rounded-2xl shadow-[0_14px_40px_rgba(34,211,238,0.30)] hover:scale-[1.03] transition-transform duration-300 relative overflow-hidden"
                >
                  <span className="absolute inset-0 bg-white/25 animate-[ctaShine_3s_ease-in-out_infinite] skew-x-12" />
                  <span className="relative flex items-center gap-2">
                    🚀 {produto.cta}
                    <ArrowRight size={18} className="animate-[nudge_1.4s_ease-in-out_infinite]" />
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-300 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Compra 100%
            segura
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" /> Garantia de 7
            dias
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-fuchsia-400" /> Acesso
            imediato
          </span>
        </div>
      </div>

      <style>{`
        @keyframes gradientMoveCta {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes ctaShine {
          0% { transform: translateX(-150%) skewX(-12deg); }
          60%, 100% { transform: translateX(260%) skewX(-12deg); }
        }
        @keyframes nudge {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        .animated-cta {
          background: linear-gradient(270deg, #22d3ee, #3b82f6, #10b981, #06b6d4, #22d3ee);
          background-size: 300% 300%;
          animation: gradientMoveCta 4s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default ProductsShowcaseSection;
