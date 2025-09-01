import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, items }) => {
  return (
    <div className="feature-card p-8 text-center rounded-2xl h-full flex flex-col items-center">
      <div className="rounded-full w-20 h-20 mb-6 flex items-center justify-center" style={{backgroundColor: 'rgba(255, 215, 0, 0.1)'}}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4 text-text-light tamil-text">{title}</h3>
      <ul className="space-y-2 tamil-text" style={{color: 'var(--text-dark)'}}>
        {items.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
