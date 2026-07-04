import React from "react";
import { motion } from "framer-motion";

const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const heroImage = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.25 },
  },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#08162f]">
      <style>{`
        @keyframes gradientMoveButton {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes shine {
          0% { transform: translateX(-150%) skewX(-12deg); }
          60%, 100% { transform: translateX(250%) skewX(-12deg); }
        }

        .animated-button {
          background: linear-gradient(270deg, #22d3ee, #3b82f6, #10b981, #06b6d4, #22d3ee);
          background-size: 300% 300%;
          animation: gradientMoveButton 4s ease infinite;
        }

        .animated-button-secondary {
          background: linear-gradient(270deg, #f59e0b, #f97316, #ec4899, #ef4444, #f59e0b);
          background-size: 300% 300%;
          animation: gradientMoveButton 4s ease infinite;
        }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.22),transparent_35%),linear-gradient(135deg,#08162f_0%,#0b1d3e_45%,#07111f_100%)]" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-6 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-[pulse_7s_ease-in-out_infinite]" />
        <div className="absolute bottom-10 right-6 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-[pulse_9s_ease-in-out_infinite]" />
        <div className="absolute top-10 right-1/3 w-56 h-56 bg-emerald-400/10 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="text-center lg:text-left"
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={heroItem}
              className="mb-6 flex items-center justify-center lg:justify-start"
            >
              <motion.img
                src="/images/logo-falcao.png"
                alt="Falcão Produtos de Limpeza"
                className="max-h-40 md:max-h-48 lg:max-h-52 w-auto drop-shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            <motion.span
              variants={heroItem}
              className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 text-white font-black text-sm md:text-base px-5 py-2 rounded-full mb-6 shadow-lg shadow-cyan-500/30"
            >
              🔥 OPORTUNIDADE ÚNICA
            </motion.span>

            <motion.h1
              variants={heroItem}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
            >
              Ganhar dinheiro{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300 bg-clip-text text-transparent">
                nunca foi tão fácil!
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-lg md:text-xl text-slate-200 mb-6 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Se eu consegui sair do zero, com pouco dinheiro e sem estrutura, e transformar isso em uma empresa sólida de produtos de limpeza,{" "}
              <strong className="text-cyan-300">você também consegue.</strong>
            </motion.p>

            <motion.div
              variants={heroItem}
              className="text-slate-200 text-base md:text-lg mb-8 space-y-3"
            >
              <p className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
                Comece hoje o seu próprio negócio
              </p>
              <p className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.9)]" />
                Sem precisar de fábrica gigante
              </p>
              <p className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.9)]" />
                Sem precisar de anos de experiência
              </p>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
            >
              <a
                href="https://go.hotmart.com/X104702363V"
                target="_blank"
                rel="noopener noreferrer"
                className="animated-button inline-flex items-center justify-center gap-2 text-white font-black text-lg md:text-xl px-8 py-5 rounded-2xl shadow-[0_18px_50px_rgba(34,211,238,0.35)] hover:scale-[1.03] transition-transform duration-300 relative overflow-hidden group animate-[pulse_2.5s_ease-in-out_infinite]"
              >
                <span className="absolute inset-0 bg-white/25 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12" />
                <span className="absolute inset-0 bg-white/20 -translate-x-full animate-[shine_3.5s_ease-in-out_infinite] skew-x-12" />
                <span className="relative">🚀 QUERO COMEÇAR AGORA</span>
              </a>

              <a
                href="https://go.hotmart.com/X104702363V"
                target="_blank"
                rel="noopener noreferrer"
                className="animated-button-secondary inline-flex items-center justify-center gap-2 text-white font-black text-lg md:text-xl px-8 py-5 rounded-2xl shadow-[0_18px_50px_rgba(249,115,22,0.30)] hover:scale-[1.03] transition-transform duration-300 relative overflow-hidden group"
              >
                <span className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12" />
                <span className="relative">💎 GARANTIR MINHA VAGA</span>
              </a>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-slate-300 text-sm"
            >
              <span>Compra 100% segura</span>
              <span>Garantia de 7 dias</span>
            </motion.div>
          </motion.div>

          <div className="flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-3xl animate-pulse" />
              <div className="absolute inset-[10%] rounded-full border border-white/10 border-dashed opacity-30 animate-[spin_30s_linear_infinite]" />

              <motion.div
                className="absolute z-20 w-28 sm:w-32 md:w-36 rounded-2xl overflow-hidden border border-white/15 bg-white/10 backdrop-blur-md shadow-2xl"
                animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{ top: "6%", left: "2%" }}
              >
                <video autoPlay muted loop playsInline className="w-full aspect-[9/16] object-cover">
                  <source src="/videos/prova-7.mp4#t=0.1" type="video/mp4" />
                </video>
              </motion.div>

              <motion.div
                className="absolute z-20 w-28 sm:w-32 md:w-36 rounded-2xl overflow-hidden border border-white/15 bg-white/10 backdrop-blur-md shadow-2xl"
                animate={{ y: [0, 12, 0], rotate: [2, -2, 2] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{ bottom: "8%", right: "2%" }}
              >
                <video autoPlay muted loop playsInline className="w-full aspect-[9/16] object-cover">
                  <source src="/videos/prova-2.mp4#t=0.1" type="video/mp4" />
                </video>
              </motion.div>

              <motion.div
                className="relative z-10 p-4 rounded-[2rem] bg-white/10 border border-white/10 shadow-2xl backdrop-blur-md"
                variants={heroImage}
                initial="hidden"
                animate="visible"
              >
                <motion.img
                  src="/images/produtoscompleto.png"
                  alt="Produtos Falcão - Linha Completa"
                  className="rounded-[1.5rem] shadow-2xl max-w-[28rem] w-full object-cover"
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;