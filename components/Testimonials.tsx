
import React, { useState, useEffect } from 'react';
import { content } from './content';

const StarIcon: React.FC = () => (
    <svg className="w-6 h-6 text-yellow-400 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
    </svg>
);

const AvatarIcon: React.FC = () => (
    <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center">
        <svg className="w-10 h-10 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
    </div>
);

interface TestimonialsProps {
  textContent: typeof content.en;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ textContent }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonialsData = textContent.testimonials;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonialsData.length]);

  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-dark-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="scroll-animate text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tamil-text">
            {textContent.testimonialsTitle}
          </h2>
          <p className="text-lg sm:text-xl text-text-light max-w-3xl mx-auto tamil-text">
            {textContent.testimonialsDescription}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            key={currentTestimonial}
            className="testimonial-card text-center p-6 sm:p-8"
          >
            <div className="flex justify-center mb-4">
              {[...Array(testimonialsData[currentTestimonial].rating)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="text-lg sm:text-xl text-white mb-6 tamil-text leading-relaxed">
              "{testimonialsData[currentTestimonial].content}"
            </p>
            <div className="flex items-center justify-center space-x-4">
              <AvatarIcon />
              <div>
                <h4 className="text-lg font-bold text-white tamil-text">
                  {testimonialsData[currentTestimonial].name}
                </h4>
                <p className="text-text-dark tamil-text">
                  {testimonialsData[currentTestimonial].role}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${index === currentTestimonial ? 'bg-primary-gold' : 'bg-gray-600'
                  }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
