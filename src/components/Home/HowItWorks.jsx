import React from "react";

const HowItWorks = () => {
  const steps = [
    { title: "Browse", desc: "Explore our curated listings." },
    { title: "Connect", desc: "Chat with verified sellers." },
    { title: "Purchase", desc: "Make your luxury dream real." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-deepViolet mb-10">How It Works</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center max-w-sm">
              <div className="text-5xl font-bold text-lavenderIndigo mb-2">{i + 1}</div>
              <h4 className="text-xl font-semibold mb-1">{step.title}</h4>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
