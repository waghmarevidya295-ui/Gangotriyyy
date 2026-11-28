import React from "react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img
          src="/images/logo.png"
          alt="Gangotri Nursery"
          className="navbar-logo"
        />

        <div>
          <h2>Gangotri Nursery</h2>
          <p>Garden Developer</p>
        </div>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
          <a href="#gallery">Gallery</a>
      </div>

      <a href="#contact" className="quote-btn">
        Get a Quote
      </a>

    </nav>
  );
}

export default Navbar;