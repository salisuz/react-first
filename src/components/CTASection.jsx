/** @format */

import React from "react";

function CTASection({ heading, text, buttonText }) {
  return (
    <div className="cta">
      <div className="cta-container">
        <div className="cta-heading">{heading}</div>
        <div className="cta-text">{text}</div>
        <div className="cta-button">{buttonText}</div>
      </div>
    </div>
  );
}

export default CTASection;
