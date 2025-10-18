import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/Terms.css";

const Terms = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="terms-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Terms & Conditions</h1>
          <p className="hero-subtitle">
            Please read these terms carefully before using Obscuria.
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="terms-content">
        <div className="terms-section">
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing or using Obscuria, you agree to be bound by these Terms & Conditions. If you do not agree, please refrain from using our website.
          </p>
        </div>

        <div className="terms-section">
          <h2>Use of Website</h2>
          <p>
            You agree to use the website for lawful purposes only. You may not use it to post harmful, illegal, or infringing content.
          </p>
        </div>

        <div className="terms-section">
          <h2>Content</h2>
          <p>
            All content on Obscuria is for informational and entertainment purposes only. We do not guarantee the accuracy, completeness, or reliability of any information.
          </p>
        </div>

        <div className="terms-section">
          <h2>User Accounts & Wishlist</h2>
          <p>
            Some features, such as the wishlist, may require creating an account or storing information locally. You are responsible for safeguarding your data and access.
          </p>
        </div>

        <div className="terms-section">
          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for their content or privacy practices. Use them at your own risk.
          </p>
        </div>

        <div className="terms-section">
          <h2>Intellectual Property</h2>
          <p>
            All materials, images, and content on Obscuria are owned by the website or its licensors. You may not reproduce, distribute, or use them for commercial purposes without permission.
          </p>
        </div>

        <div className="terms-section">
          <h2>Limitation of Liability</h2>
          <p>
            Obscuria is not liable for any damages arising from the use or inability to use the website, including loss of data or missed opportunities.
          </p>
        </div>

        <div className="terms-section">
          <h2>Changes to Terms</h2>
          <p>
            We may update these Terms & Conditions from time to time. Changes will be posted on this page, and continued use of the website indicates acceptance of the updated terms.
          </p>
        </div>

        <div className="terms-section">
          <h2>Contact Us</h2>
          <p>
            For any questions regarding these terms, contact us at: <span className="contact-email">contact@obscuria.com</span>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Terms;
