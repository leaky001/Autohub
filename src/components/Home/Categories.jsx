import React from "react";

const Categories = () => {
  const types = ["SUV", "Sport", "Sedan", "Coupe", "Convertible", "Electric"];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-deepViolet mb-8">Browse by Category</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {types.map((type) => (
            <span
              key={type}
              className="px-6 py-2 bg-brightLavender text-white rounded-full text-sm font-medium shadow"
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
