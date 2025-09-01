
import React, { useState } from 'react';
import { content } from './content';

const FaqItem: React.FC<{
    item: { question: string; answer: React.ReactNode };
    isOpen: boolean;
    onClick: () => void;
}> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b" style={{ borderColor: 'rgba(255, 215, 0, 0.2)' }}>
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-5 px-6"
                aria-expanded={isOpen}
            >
                <span className="text-lg font-semibold text-text-light tamil-text">{item.question}</span>
                <span className="transform transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}>
                     <svg className="w-6 h-6" style={{ color: 'var(--primary-gold)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out`}
                style={{ maxHeight: isOpen ? '500px' : '0px' }}
            >
                <div className="p-6 pt-0 text-text-dark tamil-text leading-relaxed">
                    {item.answer}
                </div>
            </div>
        </div>
    );
};

interface FAQProps {
  textContent: typeof content.en;
}

export const FAQ: React.FC<FAQProps> = ({ textContent }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const faqData = textContent.faqData;

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="section-bg py-16 sm:py-20 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div
                  className="scroll-animate text-center mb-12 sm:mb-16"
                >
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tamil-text">
                    {textContent.faqTitle}
                  </h2>
                   <p className="text-lg sm:text-xl text-text-light max-w-3xl mx-auto tamil-text leading-relaxed">
                    {textContent.faqIntro}
                  </p>
                </div>

                <div className="scroll-animate glass-card rounded-2xl overflow-hidden" style={{ transitionDelay: '0.2s' }}>
                    {faqData.map((item, index) => (
                        <FaqItem 
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
                 <div className="scroll-animate text-center mt-12 text-text-dark tamil-text" style={{ transitionDelay: '0.4s' }}>
                    <p>{textContent.faqOutro}</p>
                </div>
            </div>
        </section>
    );
};
