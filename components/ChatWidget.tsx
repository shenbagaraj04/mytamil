
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../App';
import { content } from './content';

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  textContent: typeof content.en;
}

const BotMessage: React.FC<{ message: Message; onSuggestionClick: (suggestion: string) => void; }> = ({ message, onSuggestionClick }) => (
    <div className="flex flex-col items-start mb-4">
        <div className="rounded-lg p-3 max-w-sm" style={{backgroundColor: 'var(--light-blue)', color: 'var(--text-light)'}}>
            <p>{message.text}</p>
        </div>
        {message.suggestions && message.suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
                {message.suggestions.map((suggestion, index) => (
                    <button
                        key={index}
                        onClick={() => onSuggestionClick(suggestion)}
                        className="bg-transparent border border-amber-400 text-amber-400 text-sm px-3 py-1 rounded-full hover:bg-amber-400 hover:text-dark-blue transition-colors"
                    >
                        {suggestion}
                    </button>
                ))}
            </div>
        )}
    </div>
);


const UserMessage: React.FC<{ text: string }> = ({ text }) => (
    <div className="flex justify-end mb-4">
        <div className="rounded-lg p-3 max-w-sm" style={{backgroundColor: 'var(--primary-gold)', color: 'var(--dark-blue)'}}>
            <p className="font-medium">{text}</p>
        </div>
    </div>
);

const LoadingIndicator: React.FC = () => (
    <div className="flex justify-start mb-4">
        <div className="rounded-lg p-3" style={{backgroundColor: 'var(--light-blue)'}}>
             <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '0s', backgroundColor: 'var(--text-dark)' }}></div>
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '0.2s', backgroundColor: 'var(--text-dark)' }}></div>
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '0.4s', backgroundColor: 'var(--text-dark)' }}></div>
            </div>
        </div>
    </div>
);

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose, messages, onSendMessage, isLoading, textContent }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSuggestionClick = (suggestion: string) => {
    onSendMessage(suggestion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[100] p-4">
      <div className="rounded-2xl shadow-2xl w-full max-w-lg h-[80vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-up" style={{backgroundColor: 'var(--dark-blue)', border: '1px solid rgba(255, 215, 0, 0.2)'}}>
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b" style={{borderColor: 'rgba(255, 215, 0, 0.2)'}}>
          <h3 className="text-xl font-bold gradient-text tamil-text">{textContent.chatTitle}</h3>
          <button onClick={onClose} className="transition-colors hover:text-amber-400" style={{color: 'var(--text-dark)'}}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto">
          {messages.map((msg, index) => (
            msg.author === 'bot' 
              ? <BotMessage key={index} message={msg} onSuggestionClick={handleSuggestionClick} />
              : <UserMessage key={index} text={msg.text} />
          ))}
          {isLoading && <LoadingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t" style={{borderColor: 'rgba(255, 215, 0, 0.2)', backgroundColor: 'var(--dark-blue)'}}>
          <form onSubmit={handleSubmit} className="flex items-center space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="form-input flex-1"
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading} className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
