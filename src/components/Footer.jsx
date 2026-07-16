import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h2>ServiceLink NG</h2>
            <p>Connecting Nigeria to Trusted Services.</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#categories">Categories</a>
              <a href="#businesses">Businesses</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Legal</h3>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ServiceLink NG. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
