import React from "react";
import "./Features.css";
import img1 from "./5.png";

export default function Features() {
  return (
    <section id="about" className="features-section">
      <div className="container">
        <div className="row align-items-start">
          <div className="col-12 mb-5">
            <div className="kicker">WE ARE — CREATIVITY, COURAGE, FUTURE</div>
            <h2 className="big-headline">
              WE EMBODY ART IN
              <br />
              VISUALS
            </h2>
          </div>
        </div>

        <div className="row gy-4 align-items-center">
          <div className="col-lg-7">
            <div className="feature-image-wrap">
              <img src={img1} alt="feature" className="feature-image" />
              <div className="thumb-stack" aria-hidden="true">
                <div className="thumb" style={{ backgroundImage: `url(${img1})` }} />
                <div className="thumb" style={{ backgroundImage: `url(${img1})` }} />
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="feature-list">
              <div className="feature-item">
                <div className="num">01</div>
                <div className="feat-text">
                  <p className="feat-title">BRINGING BOLD IDEAS TO LIFE THROUGH STYLE AND CONTENT.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="num">02</div>
                <div className="feat-text">
                  <p className="feat-title">ELEVATING PRODUCTION QUALITY WITH CUTTING-EDGE TECHNOLOGY.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="num">03</div>
                <div className="feat-text">
                  <p className="feat-title">NEW GENERATION. A NEW VISION. NEW FILM.</p>
                </div>
              </div>
            </div>
          </div>
        </div> 
      </div>
    </section>
  );
}
