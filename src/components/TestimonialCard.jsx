/** @format */

import React from "react";

function TestimonialCard({ name, role, message }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-message">"{message}"</div>
      <div className="testimonial-name">{name}</div>
      <div className="testimonial-role">{role}</div>
    </div>
  );
}

export default TestimonialCard;
