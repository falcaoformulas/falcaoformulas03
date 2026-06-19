import React from "react";
import { FaBuilding, FaCertificate, FaGraduationCap } from "react-icons/fa";

const TrustSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.10),transparent_35%),linear-gradient(180deg,#08121f_0%,#0b1422_100%)]">
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative min-h-[420px]">
            <div className="absolute -inset-4 bg-cyan-400/20 rounded-2xl blur-xl animate-pulse" />
            <img
              src="/images/fabrica.png"
              alt="Fábrica real da Falcão"
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              De{" "}
              <span className="bg-gradient-to-r from-red-300 to-orange-300 bg-clip-text text-transparent">
                zero
              </span>{" "}
              a uma{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                fábrica real
              </span>
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed mb-4">
              Se eu comecei do zero e consegui,{" "}
              <strong className="text-cyan-300">você também consegue.</strong>{" "}
              Hoje tenho minha própria fábrica, minha marca e ensino outras pessoas a fazerem o mesmo.
            </p>

            <p className="text-slate-400 text-lg leading-relaxed">
              Não é promessa vazia. É resultado real, comprovado, que você pode ver com seus próprios olhos.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="px-4 py-2 rounded-full bg-cyan-500/15 text-cyan-200 border border-cyan-300/20 flex items-center gap-2">
                <FaBuilding /> Fábrica própria
              </span>

              <span className="px-4 py-2 rounded-full bg-fuchsia-500/15 text-fuchsia-200 border border-fuchsia-300/20 flex items-center gap-2">
                <FaCertificate /> Marca registrada
              </span>

              <span className="px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-300/20 flex items-center gap-2">
                <FaGraduationCap /> +500 alunos
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;