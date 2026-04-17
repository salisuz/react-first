/** @format */

import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero
        title="Transform Your Body at SalisFitness"
        description="Join the ultimate fitness community with state-of-the-art equipment and expert trainers."
        buttonText="Start Your Journey"
      />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection
        heading="Ready to Get Fit?"
        text="Sign up today and achieve your fitness goals with our comprehensive programs."
        buttonText="Join Now"
      />
      <Footer />
    </div>
  );
}

export default App;
