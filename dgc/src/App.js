// src/App.js
import React from "react";
import "./App.css";

import Header from "./components/Header";  
import Features from "./components/Features";
import Project from "./components/Project";
import Team from "./components/Team";
import Team2 from "./components/Team2";
import ContactUs from "./components/ContactUs";   
import Services from "./components/Services"; 
import Footer from "./components/Footer";

import img1 from "./components/1.png";
import img2 from "./components/2.png";
import img3 from "./components/3.png";
import img4 from "./components/4.png";


function Hero() {
  return (
    <section className="hero" id="top" aria-label="Hero">
      {/* subtle texture overlay (keeps your existing gradient) */}
      <div className="hero-overlay" />

      {/* left & right red flares (decorative) */}
      <div className="hero-flare left" aria-hidden="true" />
      <div className="hero-flare right" aria-hidden="true" />

      {/* main title (stays above flares) */}
      <h1 className="hero-title">DID GLOBAL CINEMA</h1>
    </section>
  );
}


/* -------------------------------- */
function Carousel() {
  const images = [img1, img2, img3, img4];
  const slides = [...images, ...images];

  return (
    <section className="carousel-section" aria-label="Featured carousel">
      <div className="carousel">
        <div className="track">
          {slides.map((src, idx) => (
            <div className="card" key={idx}>
              <img src={src} alt={`slide-${idx}`} draggable="false" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- */
function Description() {
  return (
    <section className="desc-section" id="about">
      <div className="desc-overlay" />

      <div className="desc-text">
        WE ARE EXPERTS IN THE PRODUCTION OF FILMS, TV
        <br />
        SERIES, AND COMMERCIALS. WE CREATE STORIES
        <br />
        THAT CAPTIVATE AUDIENCES AROUND THE WORLD.
      </div>

      <div className="corner-left" />
      <div className="corner-right" />
    </section>
  );
}

/* -------------------------------- */
export default function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Carousel />
      <Description />
      <Features />
      <Project />
      <Team />
      <Team2 />
      <Services />
      <ContactUs />
      <Footer />
    </div>
  );
}
