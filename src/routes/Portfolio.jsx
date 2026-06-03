import React from 'react';
import HeroSection from '../pages/HeroSection';
import About from '../pages/About';
import LatestProjects from '../pages/LatestProjects';
import TechStack from '../pages/TechStack';
import Education from '../pages/Education';
import Contact from '../pages/Contact';

const Portfolio = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <section id="home">
        <HeroSection />
      </section>
      
      <section id="about" className="py-20">
        <About />
      </section>
      
      <section id="projects" className="py-20">
        <LatestProjects />
      </section>
      
      <section id="techstack" className="py-20">
        <TechStack />
      </section>

      <section id="education" className="py-20">
        <Education />
      </section>

      <section id="contact" className="py-20">
        <Contact />
      </section>
    </div>
  );
};

export default Portfolio;