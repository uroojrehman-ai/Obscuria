import React from "react";

import "../css/privacy.css"
import Header from "../components/Header";
import Footer from "../components/Footer";

const Privacy = () => {
  return (
    <>
      <Header/>

      {/* Hero Section */}
      {/* Hero Section */}
      <section className="privacy-hero">
        <h1 className="hero-title">Privacy Policy</h1>
        <p className="hero-subtitle">
          Your privacy is important to us. Learn how we collect, use, and protect your information.
        </p>
      </section>

      {/* Privacy Content */}
      <section className="privacy-content">
        {/* All your privacy policy sections */}
      </section>

      {/* Privacy Content */}
      <section className="privacy-content">
        <div className="privacy-section">
          <h2>Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, and any messages you send through our contact form. 
            We also collect non-personal information like browser type, device information, and website usage data to improve your experience.
          </p>
        </div>

        <div className="privacy-section">
          <h2>How We Use Your Information</h2>
          <p>
            Your information is used to respond to inquiries, improve our website, and provide a better user experience. We never sell or share your personal data with third parties.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Cookies & Tracking</h2>
          <p>
            We use cookies and similar technologies to enhance website functionality and analyze traffic. You can disable cookies in your browser, but some features may not function properly.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Third-Party Services</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices. Please review the privacy policies of any third-party sites you visit.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Data Security</h2>
          <p>
            We implement industry-standard measures to protect your data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is completely secure.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Children’s Privacy</h2>
          <p>
            Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children. If we become aware of such data, we will take steps to delete it.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be reflected on this page. We encourage you to review this policy periodically for updates.
          </p>
        </div>

        <div className="privacy-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, you can contact us at:
          </p>
          <p className="contact-email">contact@obscuria.com</p>
        </div>
      </section>

      <Footer/>
    </>
  );
};

export default Privacy;
