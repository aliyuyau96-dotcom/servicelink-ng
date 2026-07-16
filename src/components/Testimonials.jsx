import React from "react";
import "../styles/Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Amina Yusuf",
      city: "Kano",
      review:
        "I found a reliable electrician within minutes. The process was simple and the service was excellent.",
      rating: 5
    },
    {
      id: 2,
      name: "David Okafor",
      city: "Lagos",
      review:
        "ServiceLink NG helped me discover a trusted mechanic close to my office. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: "Fatima Ibrahim",
      city: "Abuja",
      review:
        "I love how easy it is to search by category and location. It saved me a lot of time.",
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return "⭐".repeat(rating);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <h2>What Our Users Say</h2>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="stars">{renderStars(item.rating)}</div>

              <p className="review">\"{item.review}\"</p>

              <h4 className="name">{item.name}</h4>

              <span className="city">{item.city}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
