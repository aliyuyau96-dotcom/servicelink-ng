import React from "react";
import { FaCheckCircle, FaStar, FaLock, FaRocket } from "react-icons/fa";
import "../styles/WhyChooseUs.css";

function WhyChooseUs() {
  const reasons = [
    {
      id: 1,
      icon: <FaCheckCircle />,
      title: "Verified Businesses",
      description: "All businesses are verified and reviewed by real users"
    },
    {
      id: 2,
      icon: <FaStar />,
      title: "Top Rated",
      description: "Find the best-rated professionals in your area"
    },
    {
      id: 3,
      icon: <FaLock />,
      title: "Secure & Safe",
      description: "Your information is protected and secure"
    },
    {
      id: 4,
      icon: <FaRocket />,
      title: "Quick & Easy",
      description: "Find services in seconds, not hours"
    }
  ];

  return (
    <section className="why-choose-us">
      <div className="container">
        <h2>Why Choose ServiceLink NG?</h2>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <div key={reason.id} className="reason-card">
              <div className="reason-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
