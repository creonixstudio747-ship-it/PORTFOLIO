import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about container section" id="about">
      
      {/* 1. The Vision */}
      <div className="about-block text-center animate">
        <span className="about-subtitle">The Vision</span>
        <h2 className="about-title">Architecting Digital Excellence. <br/><span className="text-gradient">One Pixel at a Time.</span></h2>
        <p className="about-desc">
          We don’t just build websites; we engineer digital identities. At RR Brothers, we believe that the modern web is no longer a 2D canvas—it’s a spatial experience. By merging the boundaries of high-end design with cutting-edge development, we create platforms that don't just exist—they perform, scale, and convert.
        </p>
      </div>

      {/* 2. Our Origin */}
      <div className="about-block split-layout animate">
        <div className="about-content">
          <span className="about-subtitle">Our Origin</span>
          <h3>The Synergy of Two</h3>
          <p>
            RR Brothers was born out of a simple observation: the digital market was divided. On one side, you had "pretty" websites that lacked speed. On the other, "fast" websites that lacked soul.
          </p>
          <p>
            We bridged that gap. By combining Rupesh’s creative intuition with Rajveer’s technical precision, we’ve created a powerhouse agency dedicated to delivering the best of both worlds. We operate on a foundation of brotherhood, meaning our partnership is built on absolute trust—a value we extend to every client we work with.
          </p>
        </div>
      </div>

      {/* 3. Our Core Pillars */}
      <div className="about-block animate">
        <div className="text-center">
          <span className="about-subtitle">Our Core Pillars</span>
          <h3>What sets RR Brothers apart in a crowded market?</h3>
          <p>We focus on the future, not the present.</p>
        </div>
        <div className="about-grid mt-4">
          <div className="about-card">
            <h4>Spatial UI/UX</h4>
            <p>We leverage Three.js and immersive 3D design to ensure your brand stands out in the "Vision Pro" era.</p>
          </div>
          <div className="about-card">
            <h4>Next-Gen Tech</h4>
            <p>Powered by Next.js 15, our architectures are optimized for sub-second load times and global scalability.</p>
          </div>
          <div className="about-card">
            <h4>Absolute Transparency</h4>
            <p>No vendor lock-in. Once the project is complete, you own 100% of the source code, credentials, and digital assets.</p>
          </div>
        </div>
      </div>

      {/* 4. Meet the Founders */}
      <div className="about-block animate">
        <div className="text-center mb-4">
          <span className="about-subtitle">Meet the Founders</span>
        </div>
        <div className="founders-grid">
          <div className="founder-card">
            <h3 className="founder-name">Rupesh <span className="founder-role">| The Visual Architect (Creative Lead)</span></h3>
            <blockquote className="founder-quote">"Design is not just what it looks like; it’s how it feels and functions."</blockquote>
            <p>Rupesh is the creative engine of RR Brothers. Specializing in UI/UX and Spatial Design, he transforms abstract ideas into intuitive, high-fidelity interfaces. His goal is to ensure that every user journey is seamless, engaging, and visually unforgettable.</p>
          </div>
          <div className="founder-card">
            <h3 className="founder-name">Rajveer Raj <span className="founder-role">| The Tech Architect (Full-Stack Developer)</span></h3>
            <blockquote className="founder-quote">"Logic is the backbone of digital innovation."</blockquote>
            <p>Rajveer handles the "under-the-hood" engineering. As a Full-Stack expert specializing in Next.js 15 and Cloud Infrastructure, he ensures that every site is bulletproof, secure, and optimized for peak performance. His focus is on building scalable systems that grow alongside your business.</p>
          </div>
        </div>
      </div>

      {/* 5. Why Partner with RR Brothers? */}
      <div className="about-block animate">
        <div className="text-center mb-4">
          <span className="about-subtitle">Why Partner with Us?</span>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <h4>Elite Efficiency</h4>
            <p>We pride ourselves on our 25-Day Delivery model. From strategy to deployment, we move fast without compromising on quality.</p>
          </div>
          <div className="about-card">
            <h4>Full Authority</h4>
            <p>We believe in your right to your own product. Upon final payment, we hand over the complete source code and all project credentials.</p>
          </div>
          <div className="about-card">
            <h4>Unwavering Support</h4>
            <p>Our relationship doesn’t end at launch. We provide 6 months of dedicated technical support to ensure your platform remains flawless.</p>
          </div>
        </div>
      </div>

      {/* 6. Call to Action */}
      <div className="about-block text-center animate" style={{marginTop: '4rem'}}>
        <h2 className="about-title">Ready to Turn Your Vision into a Digital Reality?</h2>
        <p className="about-desc mb-4" style={{maxWidth: '600px', margin: '0 auto 2rem'}}>
          Let's build something legendary together. Our team is ready to scale your brand to the next level.
        </p>
        <button className="btn btn-dark" onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})}>
          Start Your Journey Today
        </button>
      </div>

    </section>
  );
};

export default About;
