import React from "react";
import "../css/Home.css";
import { BookOpen, Ghost, Globe, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      title: "Bermuda Triangle",
      desc: "A mysterious Atlantic Ocean region where ships and planes vanish, leaving unexplained disappearances and enduring legends",
      img: "/bermuda.jpg",
    },
    {
      title: "Haunted Places",
      desc: "From abandoned asylums to ghostly castles, haunted locations whisper terrifying stories, where chilling echoes of restless spirits keep fear alive through endless nights.",
      img: "/haunted.jpg",
    },
    {
      title: "Black Holes",
      desc: "Black holes devour stars and light, bending time and space, twisting reality, and warping existence itself into mysterious cosmic abysses of unimaginable power",
      img: "/blackhole.jpg",
    },
    {
      title: "UFO Phenomena",
      desc: "Unidentified flying objects and unexplained aerial sightings continue puzzling scientists, fueling debates, mysteries, and endless speculation worldwide.",
      img: "/ufo.jpg",
    },
  ];

const testimonials = [
    {
      name: "Ava Shadows",
      review:
        "Obscuria gave me chills... I still hear whispers from the haunted castles.",
    },
    {
      name: "Liam Nightwalker",
      review:
        "The Bermuda Triangle mysteries here made me question reality itself!",
    },
    {
      name: "Sophia Moonveil",
      review:
        "Cosmic wonders section felt like stepping into another dimension.",
    },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <h2 className="features-title text-center">
          Real World <span>Mysteries</span>
        </h2>

        <div className="row">
          {features.map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="feature-card">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="feature-img"
                />
                <h3 className="feature-heading">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
            <Link to='/Gallery'>
          <a className="explore-btn">
            View Full Gallery
          </a></Link>
        </div>
      </div>


      {/* 🌌 CTA / Quote Banner */}
      <div className="cta-banner">
        <div className="overlay-stars"></div>
        <div className="overlay-fog"></div>
        <h2 className="cta-text">
          “Step into the <span>Unknown</span>. Discover <span>Obscuria</span>.”
        </h2>
      </div>

 {/* 🔮 Services / Highlights Section */}
      <div className="services-section">
        <h2 className="services-title text-center">
          Discover <span>Highlights</span>
        </h2>

        <div className="row">
          <div className="col-md-3">
            <div className="service-card">
              <Ghost size={50} color="#00ffcc" />
              <h3>Haunted Places</h3>
              <p>Explore creepy haunted locations filled with dark secrets.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <BookOpen size={50} color="#b026ff" />
              <h3>Mystical Stories</h3>
              <p>Read secret tales hidden from the pages of history.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <Globe size={50} color="#ffcc00" />
              <h3>Cosmic Wonders</h3>
              <p>Unravel the mysteries of space and unknown realms.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <Sparkles size={50} color="#ff3366" />
              <h3>Strange Phenomena</h3>
              <p>Discover phenomena beyond human understanding.</p>
            </div>
          </div>
        </div>
      </div>

       {/* 👻 Testimonials Section */}
      <div className="testimonials-section text-center mt-5">
        <h2 className="testimonials-title">
          Travelers who dared into <span>Obscuria</span> said…
        </h2>

        <div
          id="testimonialCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <div className="testimonial-card spooky-border">
                  <p className="testimonial-text">“{t.review}”</p>
                  <h5 className="testimonial-name">- {t.name}</h5>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

      {/* 📰 Newsletter Section */}
<div className="newsletter-section text-center mt-5">
  <h2 className="newsletter-title">
    Join the <span>Obscuria</span> Newsletter
  </h2>
  <p className="newsletter-subtitle">
    Get the latest mysterious stories, cosmic secrets, and haunted updates straight to your inbox.
  </p>

  <form
    className="newsletter-form"
    onSubmit={(e) => {
      e.preventDefault(); // form reload stop karega
      const email = e.target.email.value;

      // ✅ Simple email validation regex
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        alert("⚠️ Please enter your email!");
      } else if (!emailPattern.test(email)) {
        alert("❌ Please enter a valid email address!");
      } else {
        alert("🎉 You have successfully subscribed to Obscuria!");
        e.target.reset(); // input clear after submit
      }
    }}
  >
    <input
      type="email"
      name="email"
      placeholder="Enter your email..."
      className="newsletter-input"
      required
    />
    <button type="submit" className="newsletter-btn">
      Subscribe
    </button>
  </form>
</div>


    </section>
  );
};

export default Features;
