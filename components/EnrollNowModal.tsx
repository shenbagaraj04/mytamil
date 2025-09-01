
import React from 'react';
import { content } from './content';

interface EnrollNowModalProps {
  isOpen: boolean;
  onClose: () => void;
  textContent: typeof content.en;
}

export const EnrollNowModal: React.FC<EnrollNowModalProps> = ({ isOpen, onClose, textContent }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[100] p-4">
      <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-up">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 transition-colors hover:text-amber-400 z-10" style={{color: 'var(--text-dark)'}}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        {/* Left Column: Image */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12" style={{backgroundColor: 'rgba(10, 25, 47, 0.5)'}}>
            <img
                src="https://311channel.com/picx/001.png"
                alt="Mascot"
                className="max-w-full h-auto"
            />
        </div>

        {/* Right Column: Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text tamil-text">
                {textContent.enrollModalTitle}
            </h2>
            <p className="text-lg text-text-light mb-8 tamil-text leading-relaxed">
                {textContent.enrollModalText}
            </p>
            <a 
                href="https://mytamilschool.com/lms/signup/register.php" 
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="btn-primary text-lg px-8 py-4 tamil-text self-start flex items-center space-x-2">
                <span>{textContent.enrollModalBtn}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </a>
        </div>

      </div>
    </div>
  );
};
