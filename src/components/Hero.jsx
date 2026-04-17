/** @format */

import React from "react";

function Hero({ title, description, buttonText }) {
  return (
    <div className="hero" id="home">
      <div className="hero-container">
        <div className="hero-title">{title}</div>
        <div className="hero-description">{description}</div>
        <div className="hero-button">{buttonText}</div>
      </div>
    </div>
  );
}

export default Hero;
