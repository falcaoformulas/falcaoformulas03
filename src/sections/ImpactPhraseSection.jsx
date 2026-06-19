import React from "react";

const ImpactPhraseSection = () => {
  return (
    <section className="py-10 md:py-14 text-center bg-[linear-gradient(180deg,#05070d_0%,#05070d_100%)]">
      <style>{`
        @keyframes hotGradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hot-animated-text {
          background: linear-gradient(270deg, #ffd36b, #ff9f1c, #ff6b00, #ff3d2e, #ff006e, #ffd36b);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: hotGradientMove 4s ease infinite;
          filter: drop-shadow(0 0 14px rgba(255, 120, 0, 0.22));
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-4xl">
        <p className="text-2xl md:text-4xl font-black text-white leading-tight">
          Quem vê o resultado hoje não imagina o que acontece quando você{" "}
          <span className="hot-animated-text">
            começa de verdade.
          </span>
        </p>
      </div>
    </section>
  );
};

export default ImpactPhraseSection;