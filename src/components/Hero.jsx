import React from "react";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Connecting You to Trusted Services</h1>
        <p>
          Find reliable professionals and businesses in your area. From plumbers
          to lawyers, solar installers to mechanics.
        </p>
        <button className="hero-button">Explore Services</button>
      </div>
      <div className="hero-background"></div>
    </section>
  );
}

export default Hero;
