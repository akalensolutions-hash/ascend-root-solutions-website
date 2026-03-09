import React from 'react';

const HeroVectorImages = () => {
  return (
    <>
      {/* Background Vector Elements */}
      <svg className="absolute top-10 left-10 w-32 h-32 text-white/10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2"/>
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1"/>
        <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5"/>
        <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="0.5"/>
      </svg>

      <svg className="absolute top-20 right-20 w-24 h-24 text-white/10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)"/>
        <rect x="30" y="30" width="40" height="40" stroke="currentColor" strokeWidth="1" transform="rotate(45 50 50)"/>
      </svg>

      <svg className="absolute bottom-20 left-20 w-40 h-40 text-white/10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,10 90,35 75,80 25,80 10,35" stroke="currentColor" strokeWidth="2"/>
        <polygon points="50,25 75,40 65,65 35,65 25,40" stroke="currentColor" strokeWidth="1"/>
      </svg>

      <svg className="absolute bottom-10 right-10 w-36 h-36 text-white/10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 L70 30 L70 70 L50 90 L30 70 L30 30 Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M50 25 L60 35 L60 65 L50 75 L40 65 L40 35 Z" stroke="currentColor" strokeWidth="1"/>
      </svg>

      {/* Floating Security Icons */}
      <div className="absolute top-32 left-16 animate-float">
        <svg className="w-16 h-16 text-blue-300/30" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10 L80 25 L80 50 L50 90 L20 50 L20 25 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M50 30 L65 40 L65 55 L50 70 L35 55 L35 40 Z" fill="currentColor" opacity="0.3"/>
          <circle cx="50" cy="50" r="8" fill="currentColor"/>
        </svg>
      </div>

      <div className="absolute top-48 right-24 animate-float animation-delay-2000">
        <svg className="w-14 h-14 text-green-300/30" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="30" width="60" height="40" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M35 50 L45 60 L65 40" stroke="currentColor" strokeWidth="3" fill="none"/>
          <circle cx="50" cy="20" r="5" fill="currentColor"/>
        </svg>
      </div>

      <div className="absolute bottom-32 left-32 animate-float animation-delay-4000">
        <svg className="w-12 h-12 text-purple-300/30" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M50 30 L50 70 M30 50 L70 50" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="50" r="5" fill="currentColor"/>
        </svg>
      </div>

      {/* Decorative Lines */}
      <svg className="absolute top-1/4 right-1/4 w-48 h-48 text-white/5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 50 Q50 10 90 50 Q50 90 10 50" stroke="currentColor" strokeWidth="1"/>
        <path d="M25 50 Q50 25 75 50 Q50 75 25 50" stroke="currentColor" strokeWidth="0.5"/>
      </svg>

      <svg className="absolute bottom-1/4 left-1/4 w-56 h-56 text-white/5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 L80 40 L80 60 L50 90 L20 60 L20 40 Z" stroke="currentColor" strokeWidth="1"/>
        <path d="M50 25 L65 40 L65 60 L50 75 L35 60 L35 40 Z" stroke="currentColor" strokeWidth="0.5"/>
      </svg>

      {/* Tech Pattern Elements */}
      <div className="absolute top-1/3 left-1/3 w-32 h-32">
        <svg className="w-full h-full text-white/5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" stroke="currentColor" strokeWidth="1"/>
          <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="0.5"/>
          <rect x="30" y="30" width="40" height="40" stroke="currentColor" strokeWidth="0.25"/>
          <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5"/>
          <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
      </div>

      <div className="absolute bottom-1/3 right-1/3 w-28 h-28">
        <svg className="w-full h-full text-white/5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1"/>
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.25"/>
          <path d="M50 10 L50 90 M10 50 L90 50 M25 25 L75 75 M75 25 L25 75" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
      </div>

      {/* Animated Dots Pattern */}
      <div className="absolute top-20 right-1/3 w-24 h-24">
        <svg className="w-full h-full text-white/10" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="2" className="animate-pulse"/>
          <circle cx="50" cy="20" r="2" className="animate-pulse animation-delay-500"/>
          <circle cx="80" cy="20" r="2" className="animate-pulse animation-delay-1000"/>
          <circle cx="20" cy="50" r="2" className="animate-pulse animation-delay-1500"/>
          <circle cx="50" cy="50" r="2" className="animate-pulse animation-delay-2000"/>
          <circle cx="80" cy="50" r="2" className="animate-pulse animation-delay-2500"/>
          <circle cx="20" cy="80" r="2" className="animate-pulse animation-delay-3000"/>
          <circle cx="50" cy="80" r="2" className="animate-pulse animation-delay-3500"/>
          <circle cx="80" cy="80" r="2" className="animate-pulse animation-delay-4000"/>
        </svg>
      </div>

      {/* Binary Code Pattern */}
      <div className="absolute bottom-20 left-1/4 w-32 h-16 font-mono text-xs text-white/5">
        <div className="flex flex-wrap gap-1">
          {Array.from({length: 32}).map((_, i) => (
            <span key={i} className="animate-pulse" style={{animationDelay: `${i * 100}ms`}}>
              {Math.random() > 0.5 ? '1' : '0'}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default HeroVectorImages;
