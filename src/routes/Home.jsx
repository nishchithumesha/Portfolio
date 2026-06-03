import React from 'react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-indigo-800 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="flex justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800">Welcome to React</h2>
              <p className="mt-4 text-gray-600">
                This project is set up with React, Vite, and Tailwind CSS.
                Start building your awesome application!
              </p>
              <button className="mt-8 bg-indigo-600 text-white py-2 px-6 rounded-lg shadow hover:bg-indigo-700 transition duration-200">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;