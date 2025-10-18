import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/Cookies.css";

const Cookies = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="cookies-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Cookies Policy</h1>
          <p className="hero-subtitle">
            Learn how we use cookies and similar technologies to improve your experience on Obscuria.
          </p>
        </div>
      </section>

      {/* Cookies Content */}
      <section className="cookies-content">
        <div className="cookies-section">
          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences, login information, and other details for a better user experience.
          </p>
        </div>

        <div className="cookies-section">
          <h2>How We Use Cookies</h2>
          <p>
            We use cookies to:
          </p>
          <ul>
            <li>Enhance website functionality and navigation</li>
            <li>Analyze traffic and understand user behavior</li>
            <li>Remember your favorite mysteries in the wishlist</li>
            <li>Provide a personalized and interactive experience</li>
          </ul>
        </div>

        <div className="cookies-section">
          <h2>Third-Party Cookies</h2>
          <p>
            Our website may use third-party services that set their own cookies. These cookies are used for analytics, ads, or social media integrations. We do not control these cookies and recommend reviewing their policies.
          </p>
        </div>

        <div className="cookies-section">
          <h2>Managing Cookies</h2>
          <p>
            You can choose to disable or delete cookies through your browser settings. However, some features of Obscuria, like the wishlist, may not function properly without cookies.
          </p>
        </div>

        <div className="cookies-section">
          <h2>Contact Us</h2>
          <p>
            If you have questions regarding our cookies policy, contact us at: 
            <span className="contact-email"> contact@obscuria.com</span>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Cookies;
