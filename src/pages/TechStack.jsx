import React from 'react';

const TechStack = () => {
  const technologies = [
    { name: "React", level: "Intermediate" },
    { name: "JavaScript", level: "Advanced" },
    { name: "HTML/CSS", level: "Advanced" },
    { name: "Tailwind CSS", level: "Intermediate" },
    { name: "Node.js", level: "Beginner" },
    { name: "Git", level: "Intermediate" }
  ];

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">Tech Stack</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {technologies.map((tech, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{tech.name}</h3>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-indigo-600 h-2.5 rounded-full"
                style={{
                  width: tech.level === "Beginner" ? "33%" : tech.level === "Intermediate" ? "66%" : "100%"
                }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{tech.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
