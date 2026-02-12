import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

interface ChatModalProps {
  onClose: () => void;
}

export function ChatModal({ onClose }: ChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      text: "Hello! I'm PolicyLens AI. I can help you understand government policies, check eligibility, and answer questions about schemes. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! How can I assist you with government policies today?";
    }

    if (lowerMessage.includes('scholarship') || lowerMessage.includes('education')) {
      return "I can help you with education-related policies! We have schemes like PM-YASASVI for students. Would you like to know about eligibility criteria or application process?";
    }

    if (lowerMessage.includes('startup') || lowerMessage.includes('business')) {
      return "For startups and businesses, I recommend checking out the Startup India Seed Fund Scheme and Stand Up India Scheme. Both offer financial assistance for new enterprises. Would you like detailed information about either?";
    }

    if (lowerMessage.includes('health') || lowerMessage.includes('medical')) {
      return "Ayushman Bharat PM-JAY provides health coverage of ₹5 lakh per family. You can check your eligibility on our eligibility checker. Would you like me to guide you through it?";
    }

    if (lowerMessage.includes('farmer') || lowerMessage.includes('agriculture')) {
      return "PM-KISAN provides ₹6,000 per year to farmer families. The scheme is for landholding farmers with direct benefit transfer. Would you like to know about the application process?";
    }

    if (lowerMessage.includes('eligibility') || lowerMessage.includes('eligible')) {
      return "I can help you check your eligibility! Please navigate to any policy and click 'Check Eligibility'. Our AI will analyze your profile and provide a detailed assessment.";
    }

    if (lowerMessage.includes('apply') || lowerMessage.includes('application')) {
      return "Each policy has a detailed application process. You can find official links and step-by-step instructions on the policy detail page. Would you like me to guide you to a specific policy?";
    }

    if (lowerMessage.includes('document') || lowerMessage.includes('documents')) {
      return "Most government schemes require basic documents like Aadhaar card, income certificate, and bank details. Specific requirements are listed on each policy's detail page.";
    }

    if (lowerMessage.includes('thank')) {
      return "You're welcome! Feel free to ask if you have any more questions about government policies.";
    }

    return "I understand you're asking about: \"" + userMessage + "\". While I'm still learning, I recommend checking our policy database or using the search function to find relevant schemes. You can also check the eligibility checker for personalized recommendations!";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: generateBotResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-lg h-[600px] sm:h-[650px] flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Bot className="size-6" />
              </div>
              <div>
                <h3 style={{ fontWeight: 600 }}>PolicyLens AI</h3>
                <p className="caption text-white/80">Ask me anything</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`size-8 flex-shrink-0 rounded-full flex items-center justify-center ${
                  message.type === 'bot'
                    ? 'bg-gradient-to-r from-[#1E3A8A] to-[#2563EB]'
                    : 'bg-[#E2E8F0]'
                }`}>
                  {message.type === 'bot' ? (
                    <Bot className="size-5 text-white" />
                  ) : (
                    <User className="size-5 text-[#64748B]" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    message.type === 'bot'
                      ? 'bg-[#F1F5F9] text-[#0F172A]'
                      : 'bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="size-8 flex-shrink-0 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] flex items-center justify-center">
                  <Bot className="size-5 text-white" />
                </div>
                <div className="bg-[#F1F5F9] rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="size-2 bg-[#64748B] rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="size-2 bg-[#64748B] rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="size-2 bg-[#64748B] rounded-full"
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[#E2E8F0]">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your question..."
                className="flex-1 px-4 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className={`p-3 rounded-xl transition-all ${
                  input.trim()
                    ? 'bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white hover:shadow-lg'
                    : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                }`}
              >
                <Send className="size-6" />
              </button>
            </div>
            <p className="caption text-[#94A3B8] text-center mt-2">
              Powered by AI Retrieval System
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
