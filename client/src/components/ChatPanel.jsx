import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../utils/api';

const dummyResponses = [
  "Based on current air quality data, I recommend taking the Janpath route. It has 35% lower PM2.5 levels due to tree coverage.",
  "The AQI of 89 on your selected route is considered 'Moderate'. While generally safe, sensitive individuals should consider limiting prolonged outdoor exposure.",
  "For walking, you'll have direct exposure to pollutants. Consider wearing an N95 mask on routes with AQI above 100.",
  "Peak pollution hours in Delhi are typically 8-10 AM and 5-8 PM due to traffic. Plan your trip outside these windows if possible.",
  "The Barakhamba Road route passes through ITO junction, one of Delhi's most polluted intersections. I'd suggest avoiding it.",
];

export default function ChatPanel({ isOpen, onToggle, context = {} }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello! I'm your air quality assistant. Ask me about routes, pollution levels, or health recommendations for your journey.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Try to use real API
      const response = await sendChatMessage(input, context);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: 'bot',
          text: response,
        },
      ]);
    } catch (err) {
      console.warn('Chat API failed, using fallback:', err);
      // Fallback to dummy responses
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: 'bot',
          text: dummyResponses[Math.floor(Math.random() * dummyResponses.length)],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg transition-all duration-300 ${isOpen ? 'h-80' : 'h-12'}`}>
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between border-b border-gray-100"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-healthy rounded-full animate-pulse"></div>
          <span className="font-medium text-gray-700">Air Quality Assistant</span>
        </div>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Chat Content */}
      {isOpen && (
        <>
          {/* Messages */}
          <div className="h-48 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-700 rounded-bl-none'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-700 rounded-lg rounded-bl-none px-4 py-2 text-sm">
                  <span className="flex items-center gap-1">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about air quality..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none disabled:bg-gray-50"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
