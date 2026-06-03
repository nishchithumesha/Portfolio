import React from 'react';

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-600 to-indigo-700">
      <div className="text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Nishchith U</h1>
        <p className="text-xl md:text-2xl mb-8">Full Stack Developer</p>
        <div className="space-x-4">
          <button className="border-2 border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-indigo-600 transition">
            View Work
          </button>
          <button className="border-2 border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-indigo-600 transition">
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;