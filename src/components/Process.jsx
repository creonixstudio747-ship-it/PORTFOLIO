import React from 'react';
import './Process.css';

const Process = () => {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Gathering and organizing insights to understand user needs and goals.'
    },
    {
      num: '02',
      title: 'Design',
      desc: 'Crafting intuitive and functional user experiences and interfaces.'
    },
    {
      num: '03',
      title: 'Deliver',
      desc: 'Bringing the final product to life with attention to detail.'
    }
  ];

  return (
    <section className="process container section" id="process">
      <div className="process-header animate">
        <span className="process-subtitle">How it works</span>
        <h2 className="process-title">Our Process</h2>
      </div>
      
      <div className="process-grid">
        {steps.map((step, index) => (
          <div className="process-card animate" key={index} style={{ animationDelay: `${0.2 + index * 0.2}s` }}>
            <div className="card-blob"></div>
            <div className="card-content">
              <div className="card-num">{step.num}</div>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="process-cta">
        <button className="btn btn-dark">Get in Touch</button>
      </div>
    </section>
  );
};

export default Process;
