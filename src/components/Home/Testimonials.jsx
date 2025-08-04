import React from "react";

const Testimonials = () => {
  const feedbacks = [
    {
      name: "Tobi A.",
      review: "AutoHub made buying my dream car easy and enjoyable!",
    },
    {
      name: "Sandra I.",
      review: "Amazing platform with top-tier customer service.",
    },
    {
      name: "Chuka E.",
      review: "I sold my Benz in less than a week here!",
    },
  ];

  return (
    <section className="py-20 bg-magnolia">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-deepViolet mb-10">What Our Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {feedbacks.map((t, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow">
              <p className="italic text-gray-700 mb-4">"{t.review}"</p>
              <h4 className="text-lavenderIndigo font-bold">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
