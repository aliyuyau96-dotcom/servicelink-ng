import React from "react";
import "../styles/PartnerCTA.css";

function PartnerCTA() {
  const handleRegister = () => {
    console.log("Redirecting to registration page...");
    // In a real app, this would navigate to /register or open a modal
  };

  return (
    <section className="partner-section">
      <div className="container">
        <h2>Own a Business?</h2>

        <p>
          Register your business on ServiceLink NG and connect with thousands of
          customers across Nigeria.
        </p>

        <button onClick={handleRegister} className="register-button">
          Register Your Business
        </button>
      </div>
    </section>
  );
}

export default PartnerCTA;
