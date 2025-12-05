// src/components/Header.js
import React from "react";
import "./Header.css";
import img from "./10.png"; // corrected path

export default function Header() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="header-inner">

        {/* Logo */}
        <div
          className="logo"
          onClick={scrollToTop}
          style={{ cursor: "pointer" }}
          aria-label="Go to top"
        >
          <img src={img} alt="DGC Logo" className="logo-img" />
        </div>

        {/* Navigation */}
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">ABOUT US</a>
          <a href="#project">PROJECT</a>
          <a href="#team">TEAM</a>
          <a href="#services">SERVICES</a>
        </nav>

        {/* Contact Button */}
        <div className="contact">
          <span className="contact-dot" />
          <a href="#touch">GET IN TOUCH</a>
        </div>

      </div>
    </header>
  );
}
