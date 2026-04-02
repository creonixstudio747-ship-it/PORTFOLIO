import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import About from '../components/About';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px' }}>
        <About />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
