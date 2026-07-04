import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#071028] text-white overflow-x-hidden">
      {children}
      <footer className="bg-[#050b1c] border-t border-white/5 py-5 px-4 text-center">
        <p className="text-[11px] text-slate-500">
          Desenvolvido por cyl.dev · 79981178311 · Todos os direitos reservados
        </p>
      </footer>
    </div>
  );
};

export default MainLayout;