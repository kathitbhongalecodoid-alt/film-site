import React from "react";
import "./team2.css";
import img from "./teamm.png"; 

export default function Team() {
  return (
    <section id="team" className="team-section">
      <div className="section-container">

        <div className="team-text">
          <p className="team-subtitle">CREATING THE FUTURE TOGETHER</p>
          <h1 className="team-title">JOIN US</h1>

          <p className="team-description">
            WE ARE ALWAYS ON THE LOOKOUT FOR TALENT, SO IF YOU’RE LOOKING FOR
            A TEAM OF LIKE-MINDED PEOPLE TO IMPLEMENT YOUR IDEAS, JOIN US.
          </p>

          <button className="team-join-btn">JOIN</button>
        </div>

        <div className="team-image-wrapper">
          <img src={img} alt="Team" className="team-image" />
        </div>

      </div>
    </section>
  );
}
