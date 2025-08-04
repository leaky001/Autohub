import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="h-[80vh] flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-6xl font-bold text-lavenderIndigo mb-4">404</h1>
      <p className="text-gray-700 mb-6 text-lg">Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="text-brightLavender hover:underline">
        Go back to Home
      </Link>
    </section>
  );
};

export default NotFound;
