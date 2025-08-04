import React from "react";

const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-gradient-to-r from-brightLavender to-lavenderIndigo text-white py-2 px-6 rounded-2xl shadow-md hover:opacity-90 transition"
    >
      {text}
    </button>
  );
};

export default Button;
