
import React, { useEffect, useState, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatWidget } from './components/ChatWidget';
import { About } from './components/About';
import { Features } from './components/Features';
import { Contact } from './components/Contact';
import Hero from './components/Hero';
import { Testimonials } from './components/Testimonials';
import { EnrollNowModal } from './components/EnrollNowModal';
import { FAQ } from './components/FAQ';
import { content } from './components/content';

// --- Type Definitions ---
export type Language = 'en' | 'ta';

export interface Message {
  author: 'user' | 'bot';
  text: string;
  suggestions?: string[];
}

// --- SVG Icon Components ---

const Logo: React.FC = () => (
    <img src="https://mytamilschool.com/img/logo.png" alt="My Tamil School Logo" className="h-12" />
);

const MenuIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-transform transform hover:scale-125">
        {children}
    </a>
);

const HomeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const EnrollIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const ChatIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);


// --- Main Components ---

const handleSmoothScroll = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = event.currentTarget.getAttribute('href')?.substring(1);
    if (!targetId) return;

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const headerElement = document.querySelector('header');
        const headerOffset = headerElement ? headerElement.offsetHeight : 72; // 72px as a fallback
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

const Header: React.FC<{ 
    onEnrollClick: () => void;
    language: Language;
    onLanguageChange: (lang: Language) => void;
}> = ({ onEnrollClick, language, onLanguageChange }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const textContent = content[language];

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);
    
    const navLinks = [
        { href: '#home', text: textContent.navHome },
        { href: '#about', text: textContent.navAbout },
        { href: '#features', text: textContent.navFeatures },
        { href: '#testimonials', text: textContent.navTestimonials },
        { href: '#faq', text: textContent.navFaq },
        { href: '#contact', text: textContent.navContact }
    ];

    const handleMobileLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        handleSmoothScroll(event);
        setIsMenuOpen(false);
    };

    return (
        <header className="navbar fixed top-0 left-0 right-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <a href="#home" onClick={handleSmoothScroll}>
                  <Logo />
                </a>

                <nav className="hidden md:flex space-x-2 items-center">
                    {navLinks.map(link => (
                         <a key={link.href} href={link.href} onClick={handleSmoothScroll} className="nav-link tamil-text">{link.text}</a>
                    ))}
                     <div className="flex items-center space-x-2 ml-4">
                        <button onClick={() => onLanguageChange('en')} className={`p-1 font-semibold ${language === 'en' ? 'text-primary-gold' : 'text-text-dark'}`}>EN</button>
                        <span className="text-text-dark">|</span>
                        <button onClick={() => onLanguageChange('ta')} className={`p-1 font-semibold ${language === 'ta' ? 'text-primary-gold' : 'text-text-dark'}`}>TA</button>
                    </div>
                </nav>
                <button onClick={onEnrollClick} className="btn-primary tamil-text hidden md:inline-block">{textContent.enrollNow}</button>
                
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>
            
            {isMenuOpen && (
                <div className="md:hidden glass-card mx-4 mb-4 rounded-lg animate-fade-in-up" style={{animationDuration: '0.3s'}}>
                    <nav className="flex flex-col items-stretch p-4">
                        {navLinks.map((link) => (
                             <a key={link.href} href={link.href} onClick={handleMobileLinkClick} className="nav-link tamil-text text-center py-3">{link.text}</a>
                        ))}
                        <button onClick={() => { onEnrollClick(); setIsMenuOpen(false); }} className="btn-primary tamil-text w-full text-center mt-4 py-3">{textContent.enrollNow}</button>
                        <div className="flex items-center justify-center space-x-2 mt-4">
                            <button onClick={() => onLanguageChange('en')} className={`p-1 font-semibold ${language === 'en' ? 'text-primary-gold' : 'text-text-dark'}`}>English</button>
                            <span className="text-text-dark">|</span>
                            <button onClick={() => onLanguageChange('ta')} className={`p-1 font-semibold ${language === 'ta' ? 'text-primary-gold' : 'text-text-dark'}`}>தமிழ்</button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

const Footer: React.FC<{ language: Language }> = ({ language }) => {
    const textContent = content[language];
    return (
    <footer style={{backgroundColor: 'var(--light-blue)'}} className="text-text-light py-12">
      <div className="container mx-auto px-6">
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <a href="#home" onClick={handleSmoothScroll} className="inline-block mb-4">
              <Logo />
            </a>
            <p className="mt-4 tamil-text" style={{color: 'var(--text-dark)'}}>
              {textContent.footerBrandSlogan}
            </p>
            <div className="flex space-x-4 mt-6">
              <SocialIcon href="facebook.com/mytamilschool">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </SocialIcon>
              <SocialIcon href="instagram.com/mytamilschool">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </SocialIcon>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-white tamil-text">{textContent.footerQuickLinks}</h4>
            <div className="mt-4 space-y-2">
              <a href="#home" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navHome}</a>
              <a href="#about" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navAbout}</a>
              <a href="#features" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navFeatures}</a>
              <a href="#testimonials" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navTestimonials}</a>
              <a href="#faq" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navFaq}</a>
              <a href="#contact" onClick={handleSmoothScroll} className="block text-gray-400 hover:text-yellow-400 transition tamil-text">{textContent.navContact}</a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white tamil-text">{textContent.footerContact}</h4>
            <div className="mt-4 space-y-2 text-gray-400">
              <p>mytamilschoolusa@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-500 tamil-text">
            &copy; 2025 Animotronex Technologies Pvt.Ltd. {textContent.footerRights}
          </p>
        </div>
      </div>
    </footer>
    )
};

const FloatingChatButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="btn-primary fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full hidden md:flex items-center justify-center shadow-lg"
        aria-label="Open chat"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
    </button>
);

const ScrollToTopButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="fixed right-8 bottom-24 md:right-8 md:bottom-8 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
        style={{ backgroundColor: 'var(--primary-gold)' }}
        aria-label="Scroll to top"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{color: 'var(--dark-blue)'}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
    </button>
);


const MobileBottomNav: React.FC<{ 
    handleSmoothScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void; 
    onChatClick: () => void;
    onEnrollClick: () => void;
    language: Language;
}> = ({ handleSmoothScroll, onChatClick, onEnrollClick, language }) => {
    const textContent = content[language];

    const navItems = [
        { href: '#home', text: textContent.mobileNavHome, icon: <HomeIcon />, action: handleSmoothScroll },
        { text: textContent.mobileNavEnroll, icon: <EnrollIcon />, action: onEnrollClick },
        { text: textContent.mobileNavChat, icon: <ChatIcon />, action: onChatClick },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50" style={{ backgroundColor: 'var(--light-blue)', borderTop: '1px solid rgba(255, 215, 0, 0.2)', backdropFilter: 'blur(10px)', background: 'rgba(10, 25, 47, 0.8)'}}>
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => (
                    'href' in item ? (
                        <a key={item.text} href={item.href} onClick={item.action as (e: React.MouseEvent<HTMLAnchorElement>) => void} className="flex flex-col items-center justify-center text-center text-text-dark hover:text-primary-gold transition-colors w-1/3 p-2">
                            {item.icon}
                            <span className="text-xs mt-1 tamil-text">{item.text}</span>
                        </a>
                    ) : (
                        <button key={item.text} onClick={item.action as () => void} className="flex flex-col items-center justify-center text-center text-text-dark hover:text-primary-gold transition-colors w-1/3 p-2">
                            {item.icon}
                            <span className="text-xs mt-1 tamil-text">{item.text}</span>
                        </button>
                    )
                ))}
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>('ta');
    const textContent = content[language];
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            }, { threshold: 0.1 }
        );

        const elements = document.querySelectorAll('.scroll-animate');
        elements.forEach((el) => observer.observe(el));

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-parallax-speed') || '0');
                const yPos = -(window.pageYOffset * speed);
                (el as HTMLElement).style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
    const [isChatWidgetOpen, setIsChatWidgetOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const chatSession = useRef<Chat | null>(null);

    const [showScrollToTop, setShowScrollToTop] = useState(false);

    const checkScroll = () => {
        if (!showScrollToTop && window.pageYOffset > 300) {
            setShowScrollToTop(true);
        } else if (showScrollToTop && window.pageYOffset <= 300) {
            setShowScrollToTop(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        window.addEventListener('scroll', checkScroll);
        return () => window.removeEventListener('scroll', checkScroll);
    }, [showScrollToTop]);

    const startChat = async () => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            chatSession.current = ai.chats.create({ model: 'gemini-2.5-flash' });
            // Set initial greeting message when chat starts
            if (messages.length === 0) {
                 setMessages([
                    { author: 'bot', text: textContent.chatGreeting, suggestions: textContent.chatSuggestions }
                ]);
            }
        } catch (error) {
            console.error("Failed to initialize chat:", error);
            setMessages(prev => [...prev, { author: 'bot', text: "Sorry, I'm having trouble connecting right now." }]);
        }
    };
    
    useEffect(() => {
        if (isChatWidgetOpen && !chatSession.current) {
            startChat();
        }
         // Reset chat with new language greeting if chat is open and language changes
        if(isChatWidgetOpen) {
            setMessages([
                { author: 'bot', text: textContent.chatGreeting, suggestions: textContent.chatSuggestions }
            ]);
        }
    }, [isChatWidgetOpen, language]);


    const sendMessage = async (message: string) => {
        if (!chatSession.current) {
            console.error("Chat session not initialized.");
            return;
        }

        setIsLoading(true);
        setMessages(prev => [...prev, { author: 'user', text: message }]);

        try {
            const result = await chatSession.current.sendMessage({ message });
            const responseText = result.text;
            setMessages(prev => [...prev, { author: 'bot', text: responseText }]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { author: 'bot', text: "Oops! Something went wrong. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header 
                onEnrollClick={() => setIsEnrollModalOpen(true)}
                language={language}
                onLanguageChange={setLanguage}
            />
            <main>
                <Hero 
                    onEnrollClick={() => setIsEnrollModalOpen(true)} 
                    handleSmoothScroll={handleSmoothScroll}
                    textContent={textContent}
                />
                <About textContent={textContent}/>
                <Features textContent={textContent} />
                <Testimonials textContent={textContent} />
                <FAQ textContent={textContent} />
                <Contact textContent={textContent} />
            </main>
            <Footer language={language} />
            
            <EnrollNowModal 
                isOpen={isEnrollModalOpen} 
                onClose={() => setIsEnrollModalOpen(false)}
                textContent={textContent}
            />
            
            <ChatWidget
                isOpen={isChatWidgetOpen}
                onClose={() => setIsChatWidgetOpen(false)}
                messages={messages}
                onSendMessage={sendMessage}
                isLoading={isLoading}
                textContent={textContent}
            />
            
            <FloatingChatButton onClick={() => setIsChatWidgetOpen(true)} />
            {showScrollToTop && <ScrollToTopButton onClick={scrollToTop} />}

            <MobileBottomNav 
                handleSmoothScroll={handleSmoothScroll} 
                onChatClick={() => setIsChatWidgetOpen(true)}
                onEnrollClick={() => setIsEnrollModalOpen(true)}
                language={language}
            />
            <div style={{ paddingBottom: '80px' }} className="md:hidden"></div>
        </>
    );
};

export default App;