/** @format */

import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">SalisFitness</div>
        <div className="navbar-menu">
          <div>
            <div href="#home">Home</div>
          </div>
          <div>
            <div href="#features">Features</div>
          </div>
          <div>
            <div href="#testimonials">Testimonials</div>
          </div>
          <div>
            <div href="#contact">Contact</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
