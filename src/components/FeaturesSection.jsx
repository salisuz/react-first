/** @format */

import React from "react";
import FeatureCard from "./FeatureCard";

function FeaturesSection() {
  const features = [
    {
      title: "Modern Equipment",
      description:
        "Train with the latest fitness machines and free weights for optimal results.",
    },
    {
      title: "Personal Training",
      description:
        "Get personalized workout plans and guidance from certified trainers.",
    },
    {
      title: "Group Classes",
      description:
        "Join energizing group fitness classes like yoga, HIIT, and spin.",
    },
  ];

  return (
    <div className="features" id="features">
      <div className="features-container">
        <div className="section-title">Features</div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeaturesSection;
