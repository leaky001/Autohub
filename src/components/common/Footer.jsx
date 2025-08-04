import React from "react";

const Footer = () => {
  return (
    <footer className="bg-deepViolet text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">AutoHub</h2>
        <p>&copy; {new Date().getFullYear()} AutoHub. All rights reserved for 30days30apps.</p>
      </div>
    </footer>
  );
};

export default Footer;
