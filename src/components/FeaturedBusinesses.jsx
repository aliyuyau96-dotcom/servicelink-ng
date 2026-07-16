import React from "react";
import "../styles/FeaturedBusinesses.css";

function FeaturedBusinesses() {
  const businesses = [
    {
      id: 1,
      name: "Kano Solar Solutions",
      category: "Solar",
      city: "Kano State",
      rating: 5,
      reviews: 215,
      isOpen: true,
      phone: "+234-800-1234567",
      whatsapp: "+234-800-1234567",
      image: "🔆"
    },
    {
      id: 2,
      name: "Ahmed & Co. Chambers",
      category: "Lawyers",
      city: "Abuja",
      rating: 4,
      reviews: 98,
      isOpen: true,
      phone: "+234-800-2345678",
      whatsapp: "+234-800-2345678",
      image: "⚖️"
    },
    {
      id: 3,
      name: "AutoFix Garage",
      category: "Mechanics",
      city: "Lagos",
      rating: 5,
      reviews: 340,
      isOpen: true,
      phone: "+234-800-3456789",
      whatsapp: "+234-800-3456789",
      image: "🚗"
    }
  ];

  const renderStars = (rating) => {
    return "⭐".repeat(rating) + "☆".repeat(5 - rating);
  };

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (whatsapp) => {
    window.location.href = `https://wa.me/${whatsapp.replace(/\D/g, "")}`;
  };

  const handleDirections = (city) => {
    window.open(
      `https://maps.google.com/?q=${encodeURIComponent(city)}`,
      "_blank"
    );
  };

  return (
    <section className="featured" id="businesses">
      <div className="container">
        <h2>Featured Businesses</h2>
        <div className="business-grid">
          {businesses.map((business) => (
            <div key={business.id} className="card">
              <div className="card-image">{business.image}</div>
              <h3>{business.name}</h3>
              <p className="rating">
                {renderStars(business.rating)} ({business.reviews} Reviews)
              </p>
              <p className="location">📍 {business.city}</p>
              <p className={`status ${business.isOpen ? "open" : "closed"}`}>
                {business.isOpen ? "🟢 Open Now" : "🔴 Closed"}
              </p>
              <div className="card-buttons">
                <button
                  className="btn-call"
                  onClick={() => handleCall(business.phone)}
                >
                  Call
                </button>
                <button
                  className="btn-whatsapp"
                  onClick={() => handleWhatsApp(business.whatsapp)}
                >
                  WhatsApp
                </button>
                <button
                  className="btn-directions"
                  onClick={() => handleDirections(business.city)}
                >
                  Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBusinesses;
