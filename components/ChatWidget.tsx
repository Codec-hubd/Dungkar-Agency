import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { sendMessage, subscribeToMessages } from '../services/firebase';
import { ChatMessage } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Session
  useEffect(() => {
    let storedSession = localStorage.getItem('chatSessionId');
    if (!storedSession) {
      storedSession = 'guest_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chatSessionId', storedSession);
    }
    setSessionId(storedSession);
  }, []);

  // Subscribe to messages
  useEffect(() => {
    if (!sessionId) return;
    const unsubscribe = subscribeToMessages(sessionId, (msgs) => {
      setMessages(msgs as ChatMessage[]);
      // Scroll to bottom on new message
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });
    return () => unsubscribe();
  }, [sessionId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    await sendMessage(sessionId, message, 'user');
    setMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Window */}
      <div 
        className={`bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 sm:w-96 mb-4 overflow-hidden transition-all duration-300 transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none h-0 mb-0'
        }`}
      >
        {/* Header */}
        <div className="bg-bhutan-dark p-4 flex justify-between items-center text-white">
          <div>
            <h3 className="font-serif font-bold">Dungkar Support</h3>
            <p className="text-xs text-gray-300">We typically reply in a few minutes.</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 text-sm mt-10">
              👋 Hi! How can we help you plan your Bhutan trip?
            </div>
          )}
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`max-w-[80%] p-3 rounded-xl text-sm ${
                msg.sender === 'user' 
                  ? 'bg-bhutan-accent text-white self-end rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-800 self-start rounded-tl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex gap-2">
          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-grow px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-bhutan-accent"
          />
          <button 
            type="submit" 
            className="p-2 bg-bhutan-accent text-white rounded-full hover:bg-bhutan-accent/90 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-bhutan-orange hover:bg-bhutan-orange/90 text-white rounded-full shadow-lg flex items-center justify-center transition-all transform hover:scale-105"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

    </div>
  );
};

export default ChatWidget;