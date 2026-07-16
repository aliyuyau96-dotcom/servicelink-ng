import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Search from "./components/Search";
import Categories from "./components/Categories";
import FeaturedBusinesses from "./components/FeaturedBusinesses";
import BrowseByState from "./components/BrowseByState";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import PartnerCTA from "./components/PartnerCTA";
import Footer from "./components/Footer";
import "./styles/App.css";

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Search />
              <Categories />
              <FeaturedBusinesses />
              <BrowseByState />
              <WhyChooseUs />
              <Testimonials />
              <PartnerCTA />
            </>
          }
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
