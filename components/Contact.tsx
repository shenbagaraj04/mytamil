
import React from 'react';
import { content } from './content';

const icons = {
  mail: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-dark-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  phone: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-dark-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
  mapPin: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-dark-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
};

interface ContactProps {
  textContent: typeof content.en;
}

export const Contact: React.FC<ContactProps> = ({ textContent }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const message = formData.get('message') as string;

    const subject = `Contact from ${name} - My Tamil School`;
    const body = `
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
    `.trim();

    const mailtoLink = `mailto:info@mytamilschool.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;

    alert(textContent.contactAlert);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-gradient-to-br from-light-blue via-dark-blue to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="scroll-animate text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tamil-text">
            {textContent.contactTitle}
          </h2>
          <p className="text-lg sm:text-xl text-text-light max-w-3xl mx-auto tamil-text">
            {textContent.contactDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="scroll-animate" style={{ transitionDelay: '0.2s' }}>
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-gold p-3 rounded-full">
                  {icons.mail}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tamil-text">{textContent.contactEmail}</h3>
                  <p className="text-text-dark">info@mytamilschool.com</p>
                </div>
              </div>

              <img
                className="w-full rounded-2xl shadow-2xl mt-8"
                alt="Tamil mascot pointing"
                src="https://311channel.com/picx/003.png"
              />
            </div>
          </div>

          <div className="scroll-animate" style={{ transitionDelay: '0.4s' }}>
            <form onSubmit={handleSubmit} className="contact-form space-y-6">
              <div>
                <label className="block text-white mb-2 tamil-text">{textContent.contactFormName}</label>
                <input
                  type="text"
                  name="name"
                  className="form-input w-full"
                  placeholder={textContent.contactFormNamePlaceholder}
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2 tamil-text">{textContent.contactFormEmail}</label>
                <input
                  type="email"
                  name="email"
                  className="form-input w-full"
                  placeholder={textContent.contactFormEmailPlaceholder}
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2 tamil-text">{textContent.contactFormPhone}</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input w-full"
                  placeholder={textContent.contactFormPhonePlaceholder}
                />
              </div>

              <div>
                <label className="block text-white mb-2 tamil-text">{textContent.contactFormMessage}</label>
                <textarea
                  name="message"
                  className="form-input w-full h-32 resize-none"
                  placeholder={textContent.contactFormMessagePlaceholder}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-lg py-3 tamil-text"
              >
                {textContent.contactFormSubmit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
