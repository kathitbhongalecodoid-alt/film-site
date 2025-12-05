import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-line"></div>

      <div className="footer-content">

        <div className="footer-socials">
          <a href="#" className="footer-link">
            <img src="/icons/tiktok-red.png" alt="tiktok" className="footer-icon" />
            TIKTOK
          </a>

          <a href="https://www.youtube.com/" className="footer-link">
            <img src="/icons/youtube-red.png" alt="youtube" className="footer-icon" />
            YOUTUBE
          </a>

          <a href="https://www.instagram.com/accounts/login/?hl=en" className="footer-link">
            <img src="/icons/insta.png" alt="instagram" className="footer-icon" />
            INSTAGRAM
          </a>
        </div>

        <p className="footer-right">
          ©2025 DID Global Cinema
        </p>
      </div>
    </footer>
  );
}
