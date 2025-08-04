import React from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-magnolia text-eerieBlack dark:text-white">
      <Navbar />
      <main className="mt-16">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
