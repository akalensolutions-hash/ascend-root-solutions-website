import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <div className="text-center text-white">
        <div className="flex justify-center items-center mb-6">
          <img 
            src="/Logo02.jpg" 
            alt="Ascend Root Solutions" 
            className="w-24 h-24 object-contain animate-pulse rounded-lg"
          />
        </div>
        <h1 className="text-4xl font-bold mb-2 font-poppins">Ascend Root Solutions</h1>
        <p className="text-lg text-blue-100">Rooted in Trust. Rising with Technology.</p>
        <div className="mt-8 flex justify-center space-x-4">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse animation-delay-200"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-pulse animation-delay-400"></div>
        </div>
        <p className="mt-6 text-sm text-blue-200 animate-pulse">Loading amazing cybersecurity solutions...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
