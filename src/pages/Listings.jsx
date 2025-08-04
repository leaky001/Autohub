import React from "react";
import carData from "../utils/CarData";
import CarCard from "../components/common/CarCard";

const Listings = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-deepViolet text-center mb-10">All Luxury Listings</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {carData.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
};

export default Listings;
