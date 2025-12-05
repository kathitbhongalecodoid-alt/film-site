import React from "react";
import "./Team.css";
import thumb1 from "./7.png";
import thumb2 from "./8.png";
import thumb3 from "./9.png";

export default function Team() {
  return (
    
      <div className="team-inner">
        <div className="kicker">VISIONARIES BEHIND DID</div>
        <h1 className="big-headline">
          <span className="hl red">OUR TEAM</span>
          <span className="hl gap"> </span>
          <span className="hl white">REDEFINES</span>
          <img src={thumb1} alt="" className="inline-thumb large" />
          <div className="headline-row">
            <span className="hl white">CINEMATIC STORYTELLING</span>
          </div>
          <div className="headline-row">
            <span className="hl white">WITH</span>
            <img src={thumb2} alt="" className="inline-thumb" />
            <span className="hl red">ORIGINALITY &</span>
          </div>
          <div className="headline-row">
            <span className="hl white">EXCELLENCE</span>
            <img src={thumb3} alt="" className="inline-thumb small" />
          </div>
        </h1>
        <div className="cta-row">
          <button className="cta">GET IN TOUCH</button>
        </div>
      </div>
  );
}
