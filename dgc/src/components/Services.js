import React from "react";
import "./Services.css";

export default function Services() {
  return (
    <section id="services"className="services-section">
      <div className="section-container">

        <div className="services-header">
          <div>
            <p className="small-title">OUR SERVICES</p>
            <h1 className="main-title">
              BEYOND <br /> FILMMAKING
            </h1>
          </div>

          <p className="services-description">
            COMPREHENSIVE PRODUCTION SOLUTIONS. FULL SPECTRUM OF
            PRODUCTION SERVICES, ENSURING A SEAMLESS JOURNEY.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="icon-box">
              <img src="/icons/film.png" alt="film-icon" />
            </div>
            <h2 className="service-title">Film Production</h2>
            <p className="service-text">
              END-TO-END PRODUCTION SERVICES FOR FILMS, SERIES, AND DOCUMENTARIES.
            </p>
          </div>

          <div className="service-card">
            <div className="icon-box">
              <img src="/icons/tv.png" alt="tv-icon" />
            </div>
            <h2 className="service-title">TV Production</h2>
            <p className="service-text">
              END-END PRODUCTION SERVICES FOR FILMS, SERIES, AND DOCUMENTARIES.
            </p>
          </div>

          <div className="service-card">
            <div className="icon-box">
              <img src="/icons/marketing.png" alt="marketing-icon" />
            </div>
            <h2 className="service-title">Marketing</h2>
            <p className="service-text">
              END-TO-END PRODUCTION SERVICES FOR FILMS, SERIES, AND DOCUMENTARIES.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
