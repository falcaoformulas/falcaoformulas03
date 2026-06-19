import React from "react";

const ClosingSection = () => {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),linear-gradient(135deg,#08162f_0%,#0f172a_100%)]">
      <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
        <p className="text-2xl md:text-4xl font-black text-white leading-snug">
          O melhor momento para começar foi ontem.{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            O segundo melhor é agora.
          </span>
        </p>
      </div>
    </section>
  );
};

export default ClosingSection;