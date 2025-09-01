import React from 'react';
import { content } from './content';

interface AboutProps {
  textContent: typeof content.en;
}

export const About: React.FC<AboutProps> = ({ textContent }) => {
  return (
    <section id="about" className="section-bg py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* 🔹 Top Section: Left GIF + Right Points */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left GIF */}
          <div className="scroll-animate flex justify-center" style={{ transitionDelay: '0.1s' }}>
            <img
              className="w-full max-w-md rounded-2xl shadow-2xl"
              alt="Mascot Animation"
              src="https://mytamilschool.com/img/1.1.gif" // replace with your gif
            />
          </div>

          {/* Right: 10 Points in 2 columns */}
          <div className="scroll-animate grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ transitionDelay: '0.2s' }}>
            {textContent.aboutPoints?.map((point: string, index: number) => (
              <div key={index} className="glass-card p-4 rounded-xl text-white tamil-text shadow-md">
                {point}
              </div>
            ))}
          </div>
        </div>

        {/* 🔹 Bottom Section: Your existing About content */}
        <div
          className="scroll-animate text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tamil-text">
            {textContent.aboutTitle}
          </h2>
          <p className="text-lg sm:text-xl text-text-light max-w-3xl mx-auto tamil-text leading-relaxed">
            {textContent.aboutDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="scroll-animate" style={{ transitionDelay: '0.2s' }}>
            <img
              className="w-full rounded-2xl shadow-2xl"
              alt="Tamil mascot teaching"
              src="https://311channel.com/picx/002.png"
            />
          </div>

          <div className="scroll-animate space-y-6" style={{ transitionDelay: '0.4s' }}>
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 tamil-text">{textContent.aboutMissionTitle}</h3>
              <p className="text-text-light tamil-text leading-relaxed">
                {textContent.aboutMissionText}
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 tamil-text">{textContent.aboutVisionTitle}</h3>
              <p className="text-text-light tamil-text leading-relaxed">
                {textContent.aboutVisionText}
              </p>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-gold">1000+</div>
                <div className="text-white tamil-text">{textContent.aboutStudents}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-gold">50+</div>
                <div className="text-white tamil-text">{textContent.aboutTeachers}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-gold">25+</div>
                <div className="text-white tamil-text">{textContent.aboutCountries}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
