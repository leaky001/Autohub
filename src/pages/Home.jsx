import React from "react";
import Hero from "../components/Home/Hero";
import FeaturedCars from "../components/Home/FeaturedCars";
import Categories from "../components/Home/Categories";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import HowItWorks from "../components/Home/HowItWorks";
import Testimonials from "../components/Home/Testimonials";
import CallToAction from "../components/Home/CallToAction";

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedCars />
      <Categories />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
    </>
  );
};

export default Home;
