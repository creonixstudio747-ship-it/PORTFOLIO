import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <section className="portfolio container section" id="portfolio">
      <div className="portfolio-bg-blob"></div>
      <h2 className="portfolio-title text-center animate">Turning Visions Into Digital Reality</h2>
      
      <div className="portfolio-grid">
        {projects.map((item, index) => (
          <div className="portfolio-card animate" key={index} style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
            <img src="/portfolio.png" alt={`Portfolio project ${item}`} className="portfolio-img" />
            <div className="portfolio-overlay">
              <span className="portfolio-view">View Project</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
