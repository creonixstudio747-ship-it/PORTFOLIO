import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header container">
      <Link to="/" className="logo-container" style={{textDecoration: 'none'}}>
        <div className="r-symbol">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 10C15 8 18 6 22 6C27 6 30 9 30 14C30 18 28 20 24 21C28 22 30 26 31 32L32 34H27L26 29C25 25 24 23 21 23H19V34H15V10Z" fill="var(--color-text)"/>
            <path d="M19 19H22C24 19 26 17.5 26 14.5C26 11.5 24 10 21 10H19V19Z" fill="var(--color-bg)"/>
            <path d="M12 28C10 28 8 26 8 23C8 20 12 18 16 19L15 23C13 22 12 23 12 25C12 26 13 27 15 27V29C13 29 12 28.5 12 28Z" fill="var(--color-text)"/>
            <circle cx="10" cy="18" r="2" fill="var(--color-text)"/>
          </svg>
        </div>
        <div className="logo-text">RR BROTHERS</div>
      </Link>
      
      <nav className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <a href="/#portfolio" className="nav-link">Portfolio</a>
        <a href="/#blog" className="nav-link">Blog</a>
        <a href="/#contact" className="nav-link">Contact</a>
      </nav>
    </header>
  );
};

export default Header;
