import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container section">
      <div className="hero-content animate">
        <h1 className="hero-title">RR BROTHERS</h1>
        <p className="hero-tagline">
          We are Website Designers and Developers passionate about crafting compelling website experiences and innovative development solutions.
        </p>
        <button className="btn btn-light">Get in Touch</button>
      </div>
      
      <div className="hero-portraits animate" style={{ animationDelay: '0.2s' }}>
        <div className="portrait-card portrait-rupesh">
          <div className="portrait-backdrop backdrop-rupesh">
            <img src="/rupesh.png" alt="Rupesh" className="portrait-img rupesh-img" />
          </div>
          <div className="portrait-label">
            <strong>Rupesh</strong> - Designer
          </div>
        </div>
        
        <div className="portrait-card portrait-rajveer">
          <div className="portrait-backdrop backdrop-rajveer">
            <img src="/rajveer.png" alt="Rajveer" className="portrait-img rajveer-img" />
          </div>
          <div className="portrait-label">
            <strong>Rajveer</strong> - Developer
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
