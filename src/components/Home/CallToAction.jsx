import React from "react";
import Button from "../common/Button";

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-violet to-deepViolet text-white text-center">
      <h2 className="text-3xl font-bold mb-4">Ready to Drive Your Dream?</h2>
      <p className="mb-6">Join thousands of luxury car lovers today.</p>
      <Button text="Browse Listings" />
    </section>
  );
};

export default CallToAction;
