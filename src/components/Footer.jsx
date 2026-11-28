import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <img
            src="/images/logo.png"
            alt="Gangotri Nursery"
          />

          <h3>Gangotri Nursery</h3>

          <p>Garden Development</p>

          <span>
            Design • Develop • Deliver • Delight
          </span>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>

          <p>📞 9324463709</p>
          <p>📞 9892536676</p>
          <p>✉️ gangotrinursery84@gmail.com</p>
          <p>📍 Panvel, Maharashtra</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Gangotri Nursery. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;