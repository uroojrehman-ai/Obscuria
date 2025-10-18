import React, { useState } from 'react';
import Header from '../components/Header';
import "../css/Gallery.css";
import Footer from '../components/Footer';

// top mysteries
const Top10Mysteries = [
  { id: 1, title: "Bermuda Triangle", img: "/bermuda3.jpg" },
  { id: 2, title: "Loch Ness Monster", img: "/loch.jpg" },
  { id: 3, title: "Area 51", img: "/area51.jpg" },
  { id: 4, title: "Pyramids Secrets", img: "/pyramids.jpg" },
  { id: 5, title: "Stonehenge", img: "/stonehenge.jpg" },
  { id: 6, title: "Bigfoot", img: "/bigfoot.jpg" },
  { id: 7, title: "Nazca Lines", img: "/nazca.jpg" },
  { id: 8, title: "Atlantis", img: "/atlantis.jpg" },
  { id: 9, title: "Yeti", img: "/yeti.jpg" },
  { id: 10, title: "Titanic Mystery", img: "/titanic.jpg" },
];

// unsolved
const UnsolvedMysteries = [
  { id: 11, title: "Dark Matter", img: "/darkmatter.jpg", desc: "Invisible matter that makes up ~27% of the universe, but its composition is unknown." },
  { id: 12, title: "Lake Natron", img: "/lakenatron.jpg", desc: "A red alkaline lake that calcifies birds and animals, strange natural phenomenon." },
  { id: 13, title: "Mariana Trench Mysteries", img: "/marianatr.jpg", desc: "Deepest part of ocean with unknown species and unexplored terrain." },
  { id: 14, title: "Door to Hell", img: "/doortohell.jpg", desc: "Natural gas crater burning continuously for decades, a fiery natural mystery." },
  { id: 15, title: "Singing Sand Dunes", img: "/singingsand.jpg", desc: "Sand dunes that produce deep humming sounds when wind passes over them." },

];

// debated
const ControversialMysteries = [
  { id: 16, title: "Roswell UFO", img: "/roswell.jpg", desc: "The 1947 Roswell incident in New Mexico sparked widespread debate as the U.S. military initially reported a “flying disc” crash but later claimed it was a weather balloon. Many believe it was an alien spacecraft, fueling conspiracy theories. Eyewitnesses described strange debris, keeping public fascination alive. The event remains a symbol of UFO mysteries...", tags: ["Conspiracy", "Debated"] },
  { id: 17, title: "Loch Ness Monster", img: "/loch.jpg", desc: "Sightings like the 1947 Roswell crash spark debates over the existence of extraterrestrial life. Eyewitness reports of unusual objects fuel speculation, while official explanations often dismiss them. These incidents keep public fascination alive and inspire ongoing UFO investigations.", tags: ["Debated", "Myth"] },
  { id: 18, title: "Stonehenge Origins", img: "/stonehenge.jpg", desc: "The mystery behind its construction and purpose fuels speculation about advanced technology or extraterrestrial origin. Observers question how and why it was built, keeping theories about aliens or secret experiments alive.", tags: ["Debated"] },
  { id: 19, title: "Area 51 Secrets", img: "/area51.jpg", desc: "Many UFO conspiracies center around top-secret military bases, where sightings and unexplained phenomena are often reported. Places like Area 51 are rumored to house alien technology or conduct experiments, fueling decades of speculation and public fascination.", tags: ["Conspiracy"] },
  { id: 20, title: "Atlantis Lost City", img: "/atlantis.jpg", desc: "The legendary city of Atlantis has long been debated, with historians and explorers questioning whether it truly existed or is purely myth. Descriptions of its advanced civilization and sudden disappearance continue to captivate imaginations.", tags: ["Debated", "Myth"] },
];

// others
const OtherMysteries = [
  { id: 21, title: "Glow Worm Caves", img: "/glowworm.jpg" },
  { id: 22, title: "Salar de Uyuni", img: "/uyuni.jpg" },
  { id: 23, title: "Blood Falls", img: "/bloodfalls.jpg" },
  { id: 24, title: "Bioluminescent Bay", img: "/bioluminescent.jpg" },
  { id: 25, title: "Catatumbo Lightning", img: "/catatumbo.jpg" },
  { id: 26, title: "Sailing Stones of Death Valley", img: "/sailingstones.jpg" }
];



const Gallery = () => {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Header/>

      {/* Hero Section */}
      <section className="gallery-hero">
        
        
          <h1 className="hero-title">Explore the Mysteries</h1>
          <p className="hero-subtitle">
            Dive into the unexplained, the strange, and the legendary.
          </p>
          <button 
            className="hero-btn" 
            onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})}
          >
            Start Exploring
          </button>
      </section>

      {/* Top 10 Mysteries Section */}
      <section className="top10-section">
        <h2 className='text-center'>Top 10 Mysteries</h2>
        <div className="top10-grid">
          {Top10Mysteries.map((mystery) => (
            <div className="top10-card" key={mystery.id}>
              <img 
                src={mystery.img} 
                alt={mystery.title} 
                className="mystery-img"
              />
              <div className="card-content">
                <h3>{mystery.title}</h3>
                <span 
                  className={`wishlist-icon ${wishlist.includes(mystery.id) ? "active" : ""}`}
                  onClick={() => toggleWishlist(mystery.id)}
                >
                  ❤️
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Unsolved Mysteries Section */}
<section className="unsolved-section">
  <h2>Unsolved Mysteries</h2>
  <div className="unsolved-row">
    {UnsolvedMysteries.map((mystery, index) => (
      <div
        className={`unsolved-panel unsolved-panel${index + 1}`}
        key={mystery.id}
        style={{ backgroundImage: `url(${mystery.img})` }}
      >
        <h5>{mystery.title}</h5>
      </div>
    ))}
  </div>
</section>

<section className="controversial-section">
  <h2 className="section-title">Controversial / Debated Mysteries</h2>
  <div className="controversial-grid">
    {ControversialMysteries.map((mystery) => (
      <div className="controversial-card" key={mystery.id}>
        <img src={mystery.img} alt={mystery.title} className="card-img" />
        <div className="card-info">
          <div className="title-row">
            <h3 className="card-title">{mystery.title}</h3>
            <span 
              className={`wishlist-icon ${wishlist.includes(mystery.id) ? "active" : ""}`}
              onClick={() => toggleWishlist(mystery.id)}
            >❤️</span>
          </div>
          <p className="card-desc">{mystery.desc}</p>
          <div className="card-tags">
            {mystery.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
</section>


<section className="others-section">
  <h2>Others</h2>
  <div className="others-grid">
    {OtherMysteries.map((mystery) => (
      <div 
        key={mystery.id} 
        className="other-card" 
        style={{ backgroundImage: `url(${mystery.img})` }}
      >
        <div className="other-overlay">
          <h3 className="other-title">{mystery.title}</h3>
        </div>
      </div>
    ))}
  </div>
</section>

<Footer/>

    </>
  );
};

export default Gallery;
