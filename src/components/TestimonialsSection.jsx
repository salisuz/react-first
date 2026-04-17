/** @format */

import React from "react";
import TestimonialCard from "./TestimonialCard";

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Amina Musa",
      role: "Fitness Enthusiast",
      message:
        "SalisFitness has completely transformed my fitness journey. The trainers are amazing!",
    },
    {
      name: "Ibrahim Ahmed",
      role: "Weight Loss Success",
      message:
        "I lost 30 pounds in 6 months thanks to their personalized training programs.",
    },
    {
      name: "Fatima Umar",
      role: "Group Class Regular",
      message:
        "The group classes are so fun and motivating. I look forward to every session!",
    },
  ];

  return (
    <div className="testimonials" id="testimonials">
      <div className="testimonials-container">
        <div className="section-title">Testimonials</div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              message={testimonial.message}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestimonialsSection;
