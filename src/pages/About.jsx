import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import "../css/About.css"
import { FaGlobe, FaQuestionCircle, FaHeart } from "react-icons/fa";
const About = () => {
  return (
    <>
    <Header/>

  {/* Hero Section */}
       {/* Hero Section */}
      <section className="about-hero">
        <h1 className="hero-title">Obscuria</h1>
        <p className="hero-subtitle">
          Learn about the inspirations, research, and vision behind our curated mysteries.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-section">
        <h2 className="mission-title">Our Mission & Vision</h2>
        <p className="mission-desc">
          Our mission is to explore the unexplained, uncover unsolved mysteries, and present them in a way that ignites curiosity. We aim to connect people with the strange and unknown phenomena from around the world.  
          Through Obscuria, we strive to provide a platform where enthusiasts can learn, explore, and save their favorite mysteries for future reference.  
          Our vision is to inspire minds, spark conversations, and encourage everyone to question and discover the secrets of our universe.
        </p>
        <div className="mission-points">
          <div className="point">
            <span>🔍</span>
            <span>Explore mysteries from all over the globe</span>
          </div>
          <div className="point">
            <span>❓</span>
            <span>Understand unsolved phenomena and strange occurrences</span>
          </div>
          <div className="point">
            <span>💖</span>
            <span>Save and revisit your favorite mysteries</span>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="team-section">
        <h2 className="team-title">Our Team</h2>
        <div className="team-grid">
          <div className="team-card">
            <img src="/avatar1.jpg" alt="Team Member" className="team-avatar" />
            <h3 className="team-name">Alice Johnson</h3>
            <p className="team-role">Content Researcher</p>
            <p className="team-bio">
              Focuses on gathering information about unsolved phenomena, mysteries, and global curiosities.
            </p>
            <div className="team-socials">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Email</a>
            </div>
          </div>

          <div className="team-card">
            <img src="/avatar2.jpg" alt="Team Member" className="team-avatar" />
            <h3 className="team-name">Brian Smith</h3>
            <p className="team-role">Visual Designer</p>
            <p className="team-bio">
              Creates dark/neon themes and graphics that enhance the mysterious feel of Obscuria.
            </p>
            <div className="team-socials">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Email</a>
            </div>
          </div>

          <div className="team-card">
            <img src="/avatar3.jpg" alt="Team Member" className="team-avatar" />
            <h3 className="team-name">Clara Lee</h3>
            <p className="team-role">Research & Curation</p>
            <p className="team-bio">
              Specializes in curating the most fascinating and unexplained mysteries for our audience.
            </p>
            <div className="team-socials">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Email</a>
            </div>
          </div>
        </div>
      </section>


<section className="features-section">
  <h2 className="features-title">Why Explore With Us</h2>
  <div className="features-grid">
    <div className="feature-card">
      <span className="feature-icon">📜</span>
      <h3 className="feature-title">Curated Top Mysteries</h3>
      <p className="feature-desc">We handpick the most fascinating and unexplained mysteries from across the world for you to explore.
</p>
    </div>
    <div className="feature-card">
      <span className="feature-icon">💖</span>
      <h3 className="feature-title">Interactive Wishlist</h3>
      <p className="feature-desc">Quickly save all your favorite mysteries in one convenient place, allowing you to revisit and explore them anytime you like with just a single, simple click.

</p>
    </div>
    <div className="feature-card">
      <span className="feature-icon">🌌</span>
      <h3 className="feature-title">Updated Mysteries</h3>
      <p className="feature-desc">Keep yourself intrigued with regularly updated unsolved and controversial mysteries, ensuring endless fascination and new discoveries at every visit.
</p>
    </div>
    <div className="feature-card">
      <span className="feature-icon">🎨</span>
      <h3 className="feature-title">Immersive Experience</h3>
      <p className="feature-desc">A dark neon aesthetic makes exploring mysteries visually exciting and unique, creating an immersive and captivating experience.

</p>
    </div>
  </div>
</section>


<section className="timeline-section">
  <h2 className="section-title">Our Journey</h2>
  <div className="timeline">
    <div className="timeline-item">
      <span className="timeline-date">March 2025</span>
      <p>Idea of Obscuria conceived, focusing on mysterious phenomena around the globe.</p>
    </div>
    <div className="timeline-item">
      <span className="timeline-date">May 2025</span>
      <p>Gallery launched with Top 10 Mysteries, Unsolved, and Controversial categories.</p>
    </div>
    <div className="timeline-item">
      <span className="timeline-date">August 2025</span>
      <p>Introduced interactive wishlist and user-curated features.</p>
    </div>
    <div className="timeline-item">
      <span className="timeline-date">Future</span>
      <p>Plan to expand mysteries, add global map & community contributions.</p>
    </div>
  </div>
</section>



<section className="stats-section">
  <h2 className="section-title">Our Achievements</h2>
  <div className="stats-grid">
    <div className="stat-card">
      <h3>50+</h3>
      <p>Mysteries Curated</p>
    </div>
    <div className="stat-card">
      <h3>1k+</h3>
      <p>Active Users</p>
    </div>
    <div className="stat-card">
      <h3>2k+</h3>
      <p>Wishlist Saves</p>
    </div>
  </div>
</section>



<section className="testimonials-section">
  <h2 className="section-title">What Users Say</h2>
  <div className="testimonials-grid">
    <div className="testimonial-card">
      <p>"This site opened my mind to unsolved mysteries!"</p>
      <span>- Curious Explorer</span>
    </div>
    <div className="testimonial-card">
      <p>"Interactive wishlist is amazing!"</p>
      <span>- Mystery Enthusiast</span>
    </div>
    <div className="testimonial-card">
      <p>"Obscuria makes learning about the unknown fun and exciting!"</p>
      <span>- Avid Researcher</span>
    </div>
    <div className="testimonial-card">
      <p>"The dark neon aesthetic is visually stunning!"</p>
      <span>- Night Explorer</span>
    </div>
    <div className="testimonial-card">
      <p>"I love saving my favorite mysteries for later!"</p>
      <span>- Mystery Collector</span>
    </div>
    <div className="testimonial-card">
      <p>"The curated top mysteries are always intriguing."</p>
      <span>- Adventure Seeker</span>
    </div>
  </div>
</section>


<section className="cta-section">
  <div className="cta-content">
    <h2 className="cta-text">Dive into the unknown today!</h2>
    <button 
      className="cta-btn"
      onClick={() => window.location.href = "/gallery"}
    >
      Start Exploring
    </button>
  </div>
</section>



    <Footer/>
    </>
  )
}

export default About
