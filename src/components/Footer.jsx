import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer container">
      <nav className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="footer-copyright">
        © 2026 RR BROTHERS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
