import React from "react";
import { motion } from "framer-motion";
import Button from "../common/Button";
import heroImg from "../../assets/cars/hero.jpg";

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex items-center bg-gradient-to-r from-brightLavender to-lavenderIndigo text-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Luxury Cars with AutoHub
          </h1>
          <p className="text-lg mb-6">
            Your one-stop destination for premium, exotic, and luxury automobiles.
          </p>
          <Button text="Explore Listings" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={"https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg"} alt="Luxury Car" className="rounded-3xl shadow-lg" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
