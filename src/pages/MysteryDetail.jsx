import React from "react";
import { useParams } from "react-router-dom";
import Mysteriesdata from "../data/Mysteriesdata";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/MysteryDetail.css";
import MysteryDetailData from "../data/MysteriesDetailData";

const MysteryDetail = () => {
  // URL se category aur index params milenge
  const { category, index } = useParams();
const mystery = MysteryDetailData[category][Number(index)];

  return (
    <>

    <Header/>

  <main className="mystery-detail-page">

      {/* ✅ Hero Section */}
  <section className="mystery-hero">
    <div className="hero-content">
      <h1>{mystery.title}</h1>
      <p>{mystery.heroDesc}</p>
    </div>
    <div className="hero-image">
      <img src={mystery.heroImg} alt={mystery.title} />
    </div>
  </section>
  
    <section className="mystery-incidents">
      {mystery.incidents.map((incident, i) => (
        <div className={`incident ${i % 2 !== 0 ? "reverse" : ""}`} key={i}>
          <img src={incident.img} alt={`Incident ${i + 1}`} />
          <div className="incident-text">
            <h3 className="good">Incident <span>{i + 1}</span> </h3>
            <p>{incident.text}</p>
          </div>
        </div>
      ))}
    </section>

    <section className="mystery-facts-myths">
      <div className="facts">
        <h3>Facts</h3>
        <ul>
          {mystery.facts.map((fact, i) => (
            <li key={i}>{fact}</li>
          ))}
        </ul>
      </div>
      <div className="myths">
        <h3>Myths</h3>
        <ul>
          {mystery.myths.map((myth, i) => (
            <li key={i}>{myth}</li>
          ))}
        </ul>
      </div>
    </section>

    <section className="mystery-experts">
  <h3>Experts / Researchers</h3>
  <div className="experts-grid">
    {mystery.experts.map((expert, i) => (
      <div className="expert" key={i}>
        <img src={expert.img} alt={`Expert ${i + 1}`} />
        <p>{expert.info}</p>
        {/* Button */}
        <a 
          href="https://www.wikipedia.org/"
          target="_blank" 
          rel="noopener noreferrer" 
          className="expert-btn"
        >
          View More
        </a>
      </div>
    ))}
  </div>
</section>

  </main>

  <Footer />
</>

  );
};

export default MysteryDetail;
