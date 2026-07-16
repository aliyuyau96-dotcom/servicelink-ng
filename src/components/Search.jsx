import React, { useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Search.css";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchTerm, "in", location);
  };

  return (
    <section className="search-section">
      <div className="search-container">
        <h2>Search for any service</h2>
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="What service are you looking for?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="location-input-group">
            <FaMapMarkerAlt className="location-icon" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="">Select Location</option>
              <option value="kano">Kano</option>
              <option value="lagos">Lagos</option>
              <option value="abuja">Abuja</option>
              <option value="kaduna">Kaduna</option>
              <option value="jos">Jos</option>
              <option value="port-harcourt">Port Harcourt</option>
            </select>
          </div>

          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

export default Search;
