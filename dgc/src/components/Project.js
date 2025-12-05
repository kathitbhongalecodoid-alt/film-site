import React from "react";
import "./Project.css";
import img from "./6.png";

export default function Project() {
  return (
    <section id="project" className="project-section">
      <div className="container project-inner">
        <div className="project-top">
          <div className="kicker">ON SET</div>
          <h2 className="project-title">SCAMMER</h2>
          <button className="project-btn">ABOUT PROJECT</button>
        </div>
        <div className="project-visual">
          <div className="mirror-stack left">
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
          </div>
          <div className="main-wrap">
            <img src={img} alt="project" className="main-image" />
          </div>
          <div className="mirror-stack right">
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
            <div className="mirror-tile" style={{ backgroundImage: `url(${img})` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
