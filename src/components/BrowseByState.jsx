import React from "react";
import "../styles/BrowseByState.css";

function BrowseByState() {
  const states = [
    { id: 1, name: "Kano", businesses: 450 },
    { id: 2, name: "Lagos", businesses: 1200 },
    { id: 3, name: "Abuja", businesses: 800 },
    { id: 4, name: "Kaduna", businesses: 350 },
    { id: 5, name: "Jos", businesses: 280 },
    { id: 6, name: "Port Harcourt", businesses: 520 }
  ];

  return (
    <section className="browse-states">
      <div className="container">
        <h2>Browse by State</h2>
        <div className="states-grid">
          {states.map((state) => (
            <div key={state.id} className="state-card">
              <h3>{state.name}</h3>
              <p>{state.businesses} Businesses</p>
              <button>Explore</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrowseByState;
