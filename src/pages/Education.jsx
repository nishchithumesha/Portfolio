import React from 'react';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University Name",
      duration: "2019 - 2023",
      description: "Specialized in Software Engineering and Data Structures. Maintained a 3.8 GPA.",
      achievements: [
        "Dean's List for all semesters",
        "Led the Computer Science Student Association",
        "Completed research project on Machine Learning applications"
      ]
    },
    {
      id: 2,
      degree: "Advanced Web Development Certification",
      institution: "Online Learning Platform",
      duration: "2022",
      description: "Comprehensive course covering modern web development technologies.",
      achievements: [
        "Completed 10+ real-world projects",
        "Mastered React.js and Node.js",
        "Learned cloud deployment with AWS"
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-12">Education</h2>
      <div className="max-w-3xl mx-auto space-y-8">
        {education.map((edu) => (
          <div key={edu.id} className="bg-white rounded-lg shadow-lg p-6 transition-transform hover:scale-105">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
                <p className="text-gray-600">{edu.institution}</p>
              </div>
              <span className="text-indigo-600 font-medium">{edu.duration}</span>
            </div>
            
            <p className="text-gray-700 mb-4">{edu.description}</p>
            
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Key Achievements:</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {edu.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;