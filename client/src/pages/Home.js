import React, { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Projects from '../components/Projects/Projects';
import Skills from '../components/Skills/Skills';
import Experience from '../components/Experience/Experience';
import Contact from '../components/Contact/Contact';

const Home = ({ scrollTo, tab }) => {
  useEffect(() => {
    if (scrollTo === 'projects') {
      setTimeout(() => {
        const el = document.querySelector('#projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [scrollTo]);

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects initialTab={tab} />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
};

export default Home;
