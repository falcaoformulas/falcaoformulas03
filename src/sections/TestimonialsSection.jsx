import React from "react";
import { FaStar } from "react-icons/fa";

const depoimentos = [
  { texto: "Comecei com R$200 e hoje faturo mais de R$5.000 por mês só com produtos de limpeza. Mudou minha vida!", nome: "Maria S.", cidade: "São Paulo, SP" },
  { texto: "As fórmulas realmente funcionam. Meus clientes compram e voltam sempre. Melhor investimento que fiz.", nome: "Carlos R.", cidade: "Belo Horizonte, MG" },
  { texto: "Estava desempregada e em 30 dias já estava vendendo. Hoje tenho minha própria marca!", nome: "Ana P.", cidade: "Curitiba, PR" },
  { texto: "O curso é direto ao ponto. Sem enrolação. Aprendi o necessário para começar de verdade.", nome: "João M.", cidade: "Recife, PE" },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.10),transparent_35%),linear-gradient(180deg,#07111f_0%,#0a1320_100%)]">
      <div className="absolute top-12 left-12 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-10">
          O que dizem nossos <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">alunos</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {depoimentos.map((t) => (
            <div key={t.nome} className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center gap-1 mb-3 text-yellow-300 text-lg">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="text-white mb-4 italic leading-relaxed">{t.texto}</p>
              <div className="text-sm">
                <p className="font-black text-white">{t.nome}</p>
                <p className="text-slate-400">{t.cidade}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;