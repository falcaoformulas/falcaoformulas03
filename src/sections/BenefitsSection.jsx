import React from "react";
import { FaBolt, FaChartLine, FaCheckCircle, FaCoins, FaHome, FaRocket, FaShoppingCart, FaStar, FaBullseye } from "react-icons/fa";

const itens = [
  { title: "Seu lucro começa na sua própria casa.", icon: <FaHome /> },
  { title: "Pequeno investimento, grande margem.", icon: <FaCoins /> },
  { title: "Produto que vende todos os dias.", icon: <FaShoppingCart /> },
  { title: "Mercado que nunca para.", icon: <FaChartLine /> },
  { title: "Fórmulas testadas e aprovadas.", icon: <FaCheckCircle /> },
  { title: "Comece simples. Cresça rápido.", icon: <FaRocket /> },
  { title: "Transforme conhecimento em renda.", icon: <FaBullseye /> },
  { title: "Independência financeira é decisão.", icon: <FaBolt /> },
  { title: "Quem começa hoje, lucra amanhã.", icon: <FaStar /> },
];

const BenefitsSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),linear-gradient(180deg,#06101f_0%,#091827_100%)]">
      <div className="absolute top-8 left-8 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-8 right-8 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 text-white font-black text-sm px-4 py-1.5 rounded-full mb-4 shadow-lg shadow-cyan-500/30">
            POR QUE ESSA IDEIA FUNCIONA
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
            Vantagens que vendem <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">mais rápido</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Uma proposta direta, visual mais forte e promessa simples de entender.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {itens.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.25)] hover:scale-[1.02] transition-transform duration-300 animate-[float_4.5s_ease-in-out_infinite]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(59,130,246,0.10),rgba(236,72,153,0.10))] opacity-80" />
              <div className="relative">
                <div className="mb-4 text-4xl text-cyan-300 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <p className="text-white font-bold text-lg leading-snug">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;