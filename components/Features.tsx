
import React from 'react';
import { content } from './content';

const icons = {
    book: (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
            <defs>
                <linearGradient id="book-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD700" />
                    <stop offset="100%" stopColor="#FFA500" />
                </linearGradient>
                <filter id="book-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.3" />
                </filter>
            </defs>
            <g filter="url(#book-shadow)">
                <path d="M54 8H18c-3.3 0-6 2.7-6 6v36c0 3.3 2.7 6 6 6h36V8z" fill="url(#book-grad)" />
                <path d="M18 8h-4c-3.3 0-6 2.7-6 6v36c0 3.3 2.7 6 6 6h4V8z" fill="#F0B400" />
                <path d="M30 8v48c0 1.1-.9 2-2 2s-2-.9-2-2V8c0-1.1.9-2 2-2s2 .9 2 2z" fill="#0A192F" opacity="0.2" />
                <path d="M20 18h24v4H20zM20 28h24v4H20zM20 38h16v4H20z" fill="#FFF" opacity="0.8" />
                 <path d="M50 45l-3 3 3 3 5-5-5-5-2 2z" fill="#4ade80" />
            </g>
        </svg>
    ),
    users: (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
            <defs>
                <filter id="users-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="3" stdDeviation="2" floodColor="#000000" floodOpacity="0.3" />
                </filter>
            </defs>
            <g filter="url(#users-shadow)">
                <circle cx="24" cy="20" r="8" fill="#8892b0"/>
                <path d="M24 30c-6.6 0-12 5.4-12 12v6h24v-6c0-6.6-5.4-12-12-12z" fill="#ccd6f6"/>
                <circle cx="42" cy="24" r="7" fill="#F0B400"/>
                <path d="M42 33c-5.5 0-10 4.5-10 10v7h20v-7c0-5.5-4.5-10-10-10z" fill="#FFD700"/>
            </g>
        </svg>
    ),
    award: (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
             <defs>
                <radialGradient id="award-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" stopColor="#FFFBE1" />
                    <stop offset="100%" stopColor="#FFD700" />
                </radialGradient>
                 <filter id="award-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="3" dy="3" stdDeviation="2" floodColor="#000000" floodOpacity="0.4" />
                </filter>
            </defs>
            <g filter="url(#award-shadow)">
                <path d="M22 2L12 18h8l-6 12 18-18h-8l8-12z" fill="#e53e3e" />
                <path d="M42 2L52 18h-8l6 12-18-18h8l-8-12z" fill="#dd6b20" />
                <circle cx="32" cy="42" r="20" fill="url(#award-grad)" stroke="#F0B400" strokeWidth="4" />
                <path d="M32 35l3.5 7 7.5 1-5.5 5.5 1.5 8-7-3.5-7 3.5 1.5-8-5.5-5.5 7.5-1z" fill="#F0B400" />
            </g>
        </svg>
    ),
    globe: (
         <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
             <defs>
                <linearGradient id="globe-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4299e1" />
                    <stop offset="100%" stopColor="#3182ce" />
                </linearGradient>
                <filter id="globe-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.3" />
                </filter>
            </defs>
            <g filter="url(#globe-shadow)">
                <circle cx="32" cy="32" r="28" fill="url(#globe-grad)" />
                <path d="M32 4a28 28 0 000 56 28 28 0 000-56z" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="2"/>
                <path d="M42 12c-8 4-10 12-10 12s-4-8-12-10c-4-8 4-10 4-10s8 6 18 8zM20 40s8 2 12 0 8 4 8 4-2 8-10 8-10-12-10-12z" fill="#68d391"/>
            </g>
        </svg>
    ),
    heart: (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
            <defs>
                <linearGradient id="heart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f87171" />
                    <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
                <filter id="heart-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="4" stdDeviation="2" floodColor="#000000" floodOpacity="0.3" />
                </filter>
            </defs>
            <g filter="url(#heart-shadow)">
                <path d="M32 56.6L28.4 53C12.8 38.6 6 32 6 23 6 15.8 11.8 10 19 10c4.6 0 9 2.4 11.4 6.2.8-1.2 2-2.3 3.4-3.2C38.2 9.8 43 12 45 16.4c2.4 5.4 0 11.8-6.2 18L32 56.6z" transform="translate(32, 32) scale(1.2) translate(-32, -32)" fill="url(#heart-grad)" />
                <path d="M22 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM42 22c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="#fff" opacity="0.5"/>
            </g>
        </svg>
    ),
    play: (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 feature-icon-svg">
            <defs>
                <linearGradient id="play-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#63b3ed" />
                    <stop offset="100%" stopColor="#4299e1" />
                </linearGradient>
                <filter id="play-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.3" />
                </filter>
            </defs>
            <g filter="url(#play-shadow)">
                <circle cx="32" cy="32" r="28" fill="url(#play-grad)" />
                <path d="M26 20l18 12-18 12V20z" fill="#FFF" />
                <circle cx="32" cy="32" r="4" fill="#FFD700"/>
            </g>
        </svg>
    )
};

interface FeaturesProps {
  textContent: typeof content.en;
}

export const Features: React.FC<FeaturesProps> = ({ textContent }) => {

  const featuresData = [
    { icon: icons.book, title: textContent.feature1Title, description: textContent.feature1Desc },
    { icon: icons.users, title: textContent.feature2Title, description: textContent.feature2Desc },
    { icon: icons.award, title: textContent.feature3Title, description: textContent.feature3Desc },
    { icon: icons.globe, title: textContent.feature4Title, description: textContent.feature4Desc },
    { icon: icons.heart, title: textContent.feature5Title, description: textContent.feature5Desc },
    { icon: icons.play, title: textContent.feature6Title, description: textContent.feature6Desc }
  ];

  const handleFeatureClick = () => {
    alert(textContent.featureAlert);
  };

  return (
    <section id="features" className="py-16 sm:py-20 bg-gradient-to-br from-light-blue via-dark-blue to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="scroll-animate flex justify-center mb-10">
  <img
    src="https://mytamilschool.com/img/new.png"
    alt="Features Banner"
    className="w-full h-auto object-cover rounded-2xl shadow-2xl"
  />
</div>

        <div
          className="scroll-animate text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tamil-text">
            {textContent.featuresTitle}
          </h2>
          <p className="text-lg sm:text-xl text-text-light max-w-3xl mx-auto tamil-text">
            {textContent.featuresDescription}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="scroll-animate feature-card p-6 sm:p-8 rounded-2xl cursor-pointer flex flex-col items-center text-center"
              style={{ transitionDelay: `${index * 100}ms`}}
              onClick={handleFeatureClick}
            >
              <div className="mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 tamil-text">
                {feature.title}
              </h3>
              <p className="text-text-dark tamil-text leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};