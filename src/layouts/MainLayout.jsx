import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#071028] text-white overflow-x-hidden">
      {children}
    </div>
  );
};

export default MainLayout;