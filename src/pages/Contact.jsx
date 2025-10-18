import React, { useState } from 'react';
import Header from '../components/Header'
import Footer from '../components/Footer'
import "../css/Contact.css";
import { FaEnvelope, FaPhone, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple alert, a real app would send this to backend
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };
  return (
    <>
    <Header/>

 {/* Hero Section */}
      <section className="contact-hero">
        
        
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-subtitle">
            Have questions or ideas? Reach out to us!
          </p>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <h2 className="section-title">Send Us a Message</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="text" 
            name="subject" 
            placeholder="Subject (Optional)" 
            value={formData.subject} 
            onChange={handleChange} 
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            value={formData.message} 
            onChange={handleChange} 
            required 
          />
          <button type="submit">Send Message</button>
          {submitted && <p className="success-msg">Thank you! Your message has been sent.</p>}
        </form>
      </section>

      {/* Contact Info */}
      <section className="contact-info-section">
        <h2 className="section-title">Contact Info</h2>
        <div className="contact-info-grid">
          <div className="contact-item">
            <FaEnvelope className="contact-icon"/>
            <span>contact@obscuria.com</span>
          </div>
          <div className="contact-item">
            <FaPhone className="contact-icon"/>
            <span>+92 300 0000000</span>
          </div>
          <div className="contact-item">
            <FaLinkedin className="contact-icon"/>
            <span>LinkedIn</span>
          </div>
          <div className="contact-item">
            <FaInstagram className="contact-icon"/>
            <span>Instagram</span>
          </div>
          <div className="contact-item">
            <FaTwitter className="contact-icon"/>
            <span>Twitter</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta">
        <h2>Your curiosity fuels us! Send us a message.</h2>
      </section>
    <Footer/>
    </>
  )
}

export default Contact
