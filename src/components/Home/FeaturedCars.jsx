import React from "react";
import { motion } from "framer-motion";
import CarCard from "../common/CarCard";
import carData from "../../utils/CarData";

const FeaturedCars = () => {
  return (
    <section className="py-20 bg-magnolia">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-deepViolet">
          Featured Luxury Cars
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {carData.slice(0, 6).map((car, idx) => (
            <motion.div
              key={car.id}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
