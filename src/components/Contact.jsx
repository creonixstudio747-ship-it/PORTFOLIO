import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    fullName: '',
    email: '',
    projectType: 'Web Development',
    description: ''
  });
  
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    
    const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfI5E8dgcvUo7VCQEZ1SsfNZlIyXITd50P5fcszGnZrUZzJnQ/formResponse';
    
    const submittedData = new URLSearchParams({
      'entry.260184394': formData.date,
      'entry.1155836782': formData.fullName,
      'entry.202945629': formData.email,
      'entry.1223658532': formData.projectType,
      'entry.497152376': formData.description
    });

    fetch(formUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: submittedData.toString()
    })
    .then(() => {
      setStatus('Success! We will contact you shortly.');
      setFormData({
        date: new Date().toISOString().split('T')[0],
        fullName: '',
        email: '',
        projectType: 'Web Development',
        description: ''
      });
      setTimeout(() => setStatus(''), 5000);
    })
    .catch(error => {
      console.error('Error!', error.message);
      setStatus('Failed to send. Please try the email direct.');
    });
  };

  return (
    <section className="contact-section" id="contact">
      {/* Background Shapes */}
      <div className="contact-bg-shape shape-1"></div>
      <div className="contact-bg-shape shape-2"></div>
      <div className="contact-bg-shape shape-3"></div>

      <div className="container contact-container">
        
        <div className="contact-header animate">
          <h2>Let's build something exceptional.</h2>
          <p>Ready to launch your project? Get in touch with our team today.</p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Form */}
          <div className="contact-form-wrapper glassmorphism animate">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group row">
                <div className="form-field">
                  <label htmlFor="date">DATE</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="fullName">Full Name</label>
                  <input type="text" id="fullName" name="fullName" placeholder="Your Name" value={formData.fullName} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <div className="form-field">
                  <label htmlFor="email">Business Email</label>
                  <input type="email" id="email" name="email" placeholder="e.g., name@company.com" value={formData.email} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <div className="form-field">
                  <label htmlFor="projectType">Project Type</label>
                  <div className="select-wrapper">
                    <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange} required>
                      <option value="Web Development">Web Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="3D Experience">3D Experience</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <div className="form-field">
                  <label htmlFor="description">Project Description</label>
                  <textarea id="description" name="description" rows="4" placeholder="Tell us about your goals..." value={formData.description} onChange={handleChange} required></textarea>
                </div>
              </div>

              <button type="submit" className="btn btn-launch">
                Launch Project
              </button>
              {status && <p className="form-status">{status}</p>}
            </form>
          </div>

          {/* Right Column: Contact Info */}
          <div className="contact-info animate" style={{ animationDelay: '0.2s' }}>
            
            <div className="info-group">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <a href="mailto:rrbrothersagency@gmail.com">rrbrothersagency@gmail.com</a>
              </div>
            </div>

            <div className="info-group">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="info-content">
                <h4>WhatsApp Support</h4>
                <div className="whatsapp-links">
                  <a href="https://wa.me/917479934891" target="_blank" rel="noreferrer">+91 7479934891</a>
                  <span>&amp;</span>
                  <a href="https://wa.me/916202720120" target="_blank" rel="noreferrer">+91 6202720120</a>
                </div>
              </div>
            </div>

            <div className="info-group">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="info-content">
                <h4>Agency Headquarters</h4>
                <p>Patna, Bihar, India<br/><span className="subtext">(Serving clients globally)</span></p>
              </div>
            </div>

            <div className="info-group">
              <div className="info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div className="info-content">
                <h4>Availability</h4>
                <p>Mon - Sat | 10:00 AM - 08:00 PM IST</p>
              </div>
            </div>

            <div className="trust-banner">
              <div className="banner-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
              </div>
              <span>Response Time: Under 1 Hour</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
