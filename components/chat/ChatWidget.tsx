"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

const QUICK_REPLIES = [
  { label: "Tell me about your services", key: "services" },
  { label: "I want a free consultation", key: "consultation" },
  { label: "How much does it cost?", key: "cost" },
  { label: "I have a specific question", key: "question" },
];

const AUTO_RESPONSES: Record<string, string> = {
  services:
    "We offer three core services: Social Media Automation, CRM Setup & Automation, and Email/SMS Marketing Automation. Each one is customized specifically for your business. Would you like to learn more about any of these, or would you prefer to book a free consultation where we can walk you through everything?",
  consultation:
    "We'd love to chat! You can book a free 30-minute consultation directly on our calendar. There's zero obligation — it's just a friendly conversation about your business and how automation could help. Click the 'Get a Free Consultation' button in the navigation to pick a time that works for you!",
  cost:
    "Great question! Every business is different, so we don't do one-size-fits-all pricing. Most of our clients see a positive ROI within the first month or two — the time and money saved usually far exceeds the investment. The best way to get a clear picture is to book a free consultation where we can understand your needs and put together a custom plan.",
  question:
    "Of course! Go ahead and type your question below and I'll do my best to help. If it's something that needs a more detailed conversation, I can also help you book a time to chat with one of our specialists.",
  default:
    "Thanks for reaching out! That's a great question. For the best answer, I'd recommend booking a free consultation where one of our specialists can give you personalized guidance. In the meantime, feel free to explore our Services page for more details!",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! 👋 How can we help you today?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendBotResponse = (responseKey: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: AUTO_RESPONSES[responseKey] || AUTO_RESPONSES.default,
          sender: "bot",
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickReply = (key: string, label: string) => {
    setShowQuickReplies(false);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: label, sender: "user" },
    ]);
    sendBotResponse(key);
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setShowQuickReplies(false);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), sender: "user" },
    ]);
    setInput("");
    sendBotResponse("default");
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white rounded-full shadow-xl shadow-primary-orange/30 flex items-center justify-center cursor-pointer relative"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {!isOpen && <span className="pulse-ring absolute inset-0 rounded-full" />}
        {isOpen ? (
          <svg className="w-6 h-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-48px)] sm:w-96 bg-card-bg border border-card-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[min(500px,80vh)]"
            role="dialog"
            aria-label="Chat window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white p-4 flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-sm">Arizona Automated</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <p className="text-xs opacity-90">Online now</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: "200px" }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white rounded-2xl rounded-br-md"
                        : "bg-background-secondary text-foreground rounded-2xl rounded-bl-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick replies */}
              {showQuickReplies && !isTyping && (
                <div className="flex flex-wrap gap-2">
                  {QUICK_REPLIES.map((qr) => (
                    <button
                      key={qr.key}
                      onClick={() => handleQuickReply(qr.key, qr.label)}
                      className="px-3 py-1.5 text-xs font-heading font-semibold bg-primary-orange/10 text-primary-orange rounded-full border border-primary-orange/20 hover:bg-primary-orange hover:text-white transition-colors cursor-pointer"
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-background-secondary rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-foreground-muted rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="p-3 border-t border-card-border flex gap-2 flex-shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-input-border bg-input-bg text-foreground text-sm placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-primary-orange"
                aria-label="Chat message"
              />
              <button
                type="submit"
                className="p-2.5 bg-gradient-to-r from-primary-orange to-primary-orange-dark text-white rounded-xl hover:brightness-110 transition-all cursor-pointer"
                aria-label="Send message"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
