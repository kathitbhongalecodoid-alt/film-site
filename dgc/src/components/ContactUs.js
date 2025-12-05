import React, { useState } from "react";   
import "./ContactUs.css";

export default function ContactUs() {
  const [file, setFile] = useState(null); 

  return (
    <section id="touch" className="contact-section">
      <div className="section-container contact-container">

        <div className="contact-left">
          <p className="contact-label">CONTACT US</p>
          <h1 className="contact-title">
            DROP US <br /> A LINE!
          </h1>
        </div>

        <div className="contact-right">
          <form className="contact-form">

            <label>Name</label>
            <input type="text" />

            <label>Email</label>
            <input type="email" />

            <label>Service or Project</label>
            <input type="text" />

            <label>Message</label>
            <textarea maxLength={1000} />

            <div className="upload-wrapper">
              <label htmlFor="fileUpload" className="upload-btn">
                ⬆ Upload files
              </label>

              <input
                id="fileUpload"
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                hidden
              />

              {file && <p className="file-name">{file.name}</p>}
            </div>

            <button className="send-btn">SEND MESSAGE</button>

          </form>
        </div>

      </div>
    </section>
  );
}
