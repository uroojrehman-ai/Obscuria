import React from "react";
import "../css/Footer.css";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer-section mt-3">
      <div className="footer-container">

        {/* Logo & Brand */}
        <div className="footer-logo-brand">
          <div className="footer-logo">
            <img src="/logo.png" alt="Obscuria Logo" />
          </div>
          <p>
            Step into the unknown. Obscuria invites you to explore haunted places, cosmic wonders, UFO phenomena, and the secrets of the Bermuda Triangle. Discover mysterious stories, unravel cosmic mysteries, and experience the thrill of the unexplained.
          </p>
        </div>

        {/* Top Mysteries */}
        <div className="footer-mysteries">
          <h3>Top Mysteries</h3>
          <Link to="/bermuda-triangle">Bermuda Triangle</Link>
          <Link to="/black-holes">Black Holes</Link>
          <Link to="/haunted-places">Haunted Places</Link>
          <Link to="/ufo-phenomena">UFO Phenomena</Link>
        </div>

        {/* Navigation Links */}
        <div className="footer-nav">
          <h3>Navigation</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Legals */}
        <div className="footer-legal">
          <h3>Legals</h3>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/cookies">Cookie Policy</Link>
          <Link to="/FAQ">FAQ</Link>
        </div>

        {/* Social Icons */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        &copy; 2025 Obscuria. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
