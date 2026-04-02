import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      q: "How long does it take to deliver a pre-built application or website?",
      a: "We usually complete the entire pre-built application or website development within 25 days, including deployment, testing, and final handover."
    },
    {
      q: "Do you provide the complete source code after development?",
      a: "Yes, absolutely. Once the development is complete and the final payment is processed, we hand over the entire source code, along with all project files and credentials. The complete authority of the code remains yours."
    },
    {
      q: "What's the difference between a pre-built and a custom development project?",
      a: "Our pre-built projects come with ready-made modules that can be quickly deployed and customized with your branding - perfect for fast launches. In contrast, custom development is built from scratch according to your unique requirements, giving you complete flexibility in design, functionality, and integrations."
    },
    {
      q: "Do you provide maintenance and support after delivery?",
      a: "Yes, we provide 6 months of maintenance and support after project delivery. During this period, if there's any glitch, bug, or technical issue, our team will resolve it promptly at no extra cost."
    },
    {
      q: "What technologies do you use for development?",
      a: "We use modern technologies like React JS, React Native, Node JS, and Next JS for frontend and backend, along with Figma for UI/UX design and Hostinger/AWS for hosting. This ensures high performance, scalability, and long-term reliability."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="faq container section" id="faq">
      <h2 className="faq-title animate">Frequently Asked Questions</h2>
      
      <div className="faq-accordion animate" style={{ animationDelay: '0.2s' }}>
        {faqs.map((faq, index) => {
          const isActive = index === activeIndex;
          return (
            <div className={`faq-item ${isActive ? 'active' : ''}`} key={index}>
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                {isActive ? <strong>{faq.q}</strong> : faq.q}
                <span className="faq-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9" stroke="var(--color-text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
              <div className="faq-answer" style={{ maxHeight: isActive ? '300px' : '0', opacity: isActive ? 1 : 0 }}>
                <p>{faq.a}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="faq-cta text-center mt-5 mb-5" style={{ marginTop: '80px', marginBottom: '80px' }}>
        <button className="btn btn-dark" style={{ padding: '16px 40px', fontSize: '1.2rem', borderRadius: '40px' }}>Get in Touch</button>
      </div>
    </section>
  );
};

export default FAQ;
