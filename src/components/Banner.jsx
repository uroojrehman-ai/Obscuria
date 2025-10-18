import React from 'react'
import "../css/Home.css"
import { Link } from 'react-router-dom'
const Banner = () => {
  return (
   <section className="hero-section d-flex align-items-center justify-content-center text-center">
      <div className="overlay"></div>
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      <div className="hero-content">
        <h1 className="hero-title">Welcome to <span>Obscuria</span></h1>
        <p className="hero-subtitle">
          Unveiling the secrets of the mysterious world
        </p>
        <Link to="/Mysteries"><button className="btn explore-btn">🔮 Explore Mysteries</button>
        </Link>
      </div>
    </section>
  )
}

export default Banner
