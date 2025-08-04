import React from "react";
import { toast } from "react-toastify";

const CarCard = ({ car }) => {
  const handleWishlist = () => {
    toast.success(`${car.model} added to wishlist!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img src={car.image} alt={car.model} className="h-56 w-full object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold text-deepViolet">{car.model}</h3>
        <p className="text-sm text-gray-600 mb-2">{car.description}</p>
        <p className="font-bold text-lg text-violet">₦{car.price.toLocaleString()}</p>
        <button
          onClick={handleWishlist}
          className="mt-3 text-sm text-lavenderIndigo hover:underline"
        >
          Add to Wishlist
        </button>
      </div>
    </div>
  );
};

export default CarCard;
