import React from "react";
import {
  FaUtensils,
  FaBolt,
  FaHammer,
  FaHome,
  FaGavel,
  FaWrench
} from "react-icons/fa";
import "../styles/Categories.css";

function Categories() {
  const categories = [
    { id: 1, name: "Restaurants", icon: <FaUtensils /> },
    { id: 2, name: "Solar", icon: <FaBolt /> },
    { id: 3, name: "Carpenters", icon: <FaHammer /> },
    { id: 4, name: "Interior Design", icon: <FaHome /> },
    { id: 5, name: "Lawyers", icon: <FaGavel /> },
    { id: 6, name: "Mechanics", icon: <FaWrench /> }
  ];

  return (
    <section className="categories" id="categories">
      <div className="container">
        <h2>Popular Categories</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
