import React from "react";

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-magnolia">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-deepViolet">Why Choose AutoHub?</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold text-violet mb-2">Luxury You Can Trust</h3>
            <p>Handpicked exotic cars from top dealers with verified history.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-violet mb-2">Transparent Pricing</h3>
            <p>No hidden fees. Just great deals from real owners and dealers.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-violet mb-2">Top-Notch Support</h3>
            <p>Dedicated customer service to guide your luxury purchase.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
