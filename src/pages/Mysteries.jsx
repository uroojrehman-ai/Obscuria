import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import "../css/Mysteries.css"
import mysteriesData from '../data/Mysteriesdata';
import { Link } from 'react-router-dom';

// Agar images public folder me hain to path esay hoga:
const images = [
  "/galaxy.jpg",
  "/ufo.jpg",
  "/haunted_castle.jpg",
  "/fog.jpg",
];

// Helper function to render each section
  const renderSection = (title, data, category) => (
  <section className="mystery-section">
    <h2 className="section-title">{title}</h2>
    <div className="categories-grid">
      {data.map((item, index) => (
        <div className="mystery-card" key={index}>
          <img src={item.img} alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <Link to={`/mystery/${category}/${index}`}>
            <button className="read-more">Read More</button>
          </Link>
        </div>
      ))}
    </div>
  </section>
  );

const Mysteries = () => {
  const [current, setCurrent] = useState(0);

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Header />

      <section className="hero-section">
        <div
          className="hero-slide"
          style={{ backgroundImage: `url(${images[current]})` }}
        ></div>

        <div className="hero-content">
          <h1 className="hero-title">Unsolved Mysteries of the World</h1>
          <p className="hero-subtitle">
            Dive into the unknown and explore secrets that remain hidden…
          </p>
        </div>

        {/* Carousel Indicators */}
        <div className="hero-indicators">
          {images.map((_, index) => (
            <span
              key={index}
              className={`indicator ${index === current ? "active" : ""}`}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>
      </section>

  {renderSection("🌊 Aqua Mysteries", mysteriesData.aqua, "aqua")}
{renderSection("🏜️ Land Mysteries", mysteriesData.land, "land")}
{renderSection("🌲 Forest Mysteries", mysteriesData.forest, "forest")}
{renderSection("🌌 Universe Mysteries", mysteriesData.universe, "universe")}
{renderSection("🏰 Haunted Mysteries", mysteriesData.haunted, "haunted")}


      <Footer />
    </>
  );
};

export default Mysteries;
