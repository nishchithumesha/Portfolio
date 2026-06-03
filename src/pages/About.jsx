import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <p className="text-gray-600">
              Hi, I'm [Your Name], a passionate web developer with a strong focus on creating 
              beautiful and functional web applications. I specialize in front-end development 
              and love working with modern technologies.
            </p>
            <p className="text-gray-600">
              With [X] years of experience in web development, I've worked on various projects 
              ranging from small business websites to complex web applications.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Core Skills</h3>
            <ul className="space-y-2 text-gray-600">
              <li>✓ Frontend Development (React, Vue.js)</li>
              <li>✓ Backend Development (Node.js, Python)</li>
              <li>✓ Database Management (MongoDB, MySQL)</li>
              <li>✓ UI/UX Design</li>
              <li>✓ Responsive Web Design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;