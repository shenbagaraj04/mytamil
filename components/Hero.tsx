
import React from 'react';
import { content } from './content';

interface HeroProps {
    onEnrollClick: () => void;
    handleSmoothScroll: (event: React.MouseEvent<HTMLAnchorElement>) => void;
    textContent: typeof content.en;
}

const Hero: React.FC<HeroProps> = ({ onEnrollClick, handleSmoothScroll, textContent }) => {
  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden py-16">
      <div className="absolute inset-0 bg-black bg-opacity-40 z-0"></div>
      
      <div className="comic-background">
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          {[...Array(72)].map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="50"
              x2="50"
              y2="-10"
              stroke="var(--primary-gold)"
              strokeWidth="0.2"
              transform={`rotate(${i * 5}, 50, 50)`}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="scroll-animate">
          <img
            className="w-32 sm:w-40 h-auto mx-auto mb-6 sm:mb-8"
            alt="MyTamilSchool Mascot"
            src="https://311channel.com/picx/001.png"
          />
        </div>

        <h1 className="scroll-animate text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6 tamil-text" style={{ transitionDelay: '0.2s' }}>
          {textContent.heroTitle}
        </h1>

        <div className="scroll-animate text-lg sm:text-xl md:text-2xl text-white mb-6 sm:mb-8 tamil-text max-w-4xl mx-auto" style={{ transitionDelay: '0.4s' }}>
          <span className="block sm:inline">{textContent.heroSubtitle1}</span>
          <span className="block sm:inline"> {textContent.heroSubtitle2}</span>
        </div>

        <p className="scroll-animate text-base sm:text-lg md:text-xl text-text-light mb-8 sm:mb-10 tamil-text max-w-3xl mx-auto leading-relaxed" style={{ transitionDelay: '0.6s' }}>
           {textContent.heroDescription}
        </p>

        <div className="scroll-animate flex flex-col sm:flex-row gap-4 justify-center items-center" style={{ transitionDelay: '0.8s' }}>
          <button
            onClick={onEnrollClick}
            className="btn-primary text-lg px-8 py-3 sm:py-4 tamil-text w-full sm:w-auto"
          >
            {textContent.heroBtnPrimary}
          </button>
          <a
            href="#about"
            onClick={handleSmoothScroll}
            className="btn-secondary text-lg px-8 py-3 sm:py-4 tamil-text w-full sm:w-auto"
          >
            {textContent.heroBtnSecondary}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
