import React from "react";
import "../css/Home.css";
import { Link } from "react-router-dom";

const Intro = () => {
  return (
    <section className="intro-section d-flex align-items-center" id="intro">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Side - Image */}
          <div className="col-md-7 intro-img fade-in-left">
            <img
              src="/forest.jpg"
              alt="Mysterious World"
              className="img-fluid rounded shadow-lg"
            />
          </div>

          {/* Right Side - Text */}
          <div className="col-md-5 fade-in-right">
            <h2 className="intro-title">
  Explore the <span>Mysteries of the World</span>
</h2>
<p className="intro-text">
  From the darkest forests to the depths of space,  
  the world hides secrets waiting to be uncovered.  
  Creepy legends, unsolved cases, haunted places,  
  and cosmic mysteries — all gathered here in one place.  
  Dare to step into the unknown and discover what lies beyond.
</p>
<Link to="/About"><a  className="explore-btn">Discover More</a></Link>
          </div>
        </div>
      </div>
    </section>

  );
};

export default Intro;
