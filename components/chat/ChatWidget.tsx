"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

const BUSINESS_CONTEXT = {
  name: "Arizona Automated Integrations",
  email: "admin@arizonaautomatedintegrations.com",
  location: "Arizona",
  services: [
    {
      name: "Social Media Automation",
      details: "We set up automated content scheduling, cross-platform posting, and engagement tracking. Save 10+ hours per week on social media. We connect all your social accounts to one centralized system.",
    },
    {
      name: "CRM Setup & Automation",
      details: "We set up and automate your CRM so every lead is captured, scored, and followed up with automatically. No more leads falling through the cracks. Full pipeline visibility.",
    },
    {
      name: "Email & SMS Marketing Automation",
      details: "Automated email sequences, SMS reminders, re-engagement campaigns. Text messages have a 98% open rate. We build nurture sequences that run 24/7.",
    },
  ],
  pricing: "Pricing is customized per business. Most automation packages start around $500/month. Clients typically see ROI within 30-60 days. No hidden fees, no long-term contracts.",
  setup: "Most setups are fully running within 2-4 weeks. Simple projects like email sequences can be done in about a week. We handle all the technical setup.",
  consultation: "We offer free 30-minute consultations with zero obligation. You can book one through the 'Get a Free Consultation' button on our site.",
  team: "We're a small Arizona-based team: Alex Rivera (Founder), Jordan Chen (CRM Specialist), and Sam Martinez (Marketing Automation Expert).",
  industries: "We work with local Arizona businesses — real estate, trades/contracting, dental offices, landscaping, insurance, fitness studios, and most service-based businesses.",
  techLevel: "You don't need to be tech-savvy at all. If you can use a smartphone and check email, you're good. We handle all the technical work.",
};

function findBestResponse(input: string): string {
  const lower = input.toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|howdy|good morning|good afternoon|what's up|sup)\b/.test(lower)) {
    return "Hey there! Welcome to Arizona Automated Integrations. I can help you learn about our services, pricing, setup process, or anything else about what we do. What would you like to know?";
  }

  // Services - general
  if (/what (do you|can you) (do|offer)|services|what.*help|how.*help/i.test(lower)) {
    return `We offer three core services:\n\n1. **Social Media Automation** — ${BUSINESS_CONTEXT.services[0].details}\n\n2. **CRM Setup & Automation** — ${BUSINESS_CONTEXT.services[1].details}\n\n3. **Email & SMS Marketing** — ${BUSINESS_CONTEXT.services[2].details}\n\nWant to know more about any of these?`;
  }

  // Social media specific
  if (/social media|social|posting|content|instagram|facebook|tiktok/i.test(lower)) {
    return `Great question! ${BUSINESS_CONTEXT.services[0].details}\n\nThis is the same approach companies like Nike use — we've just made it affordable for local businesses. Want to learn more or book a free consultation?`;
  }

  // CRM specific
  if (/crm|leads?|follow.?up|pipeline|customer.?relation|sales/i.test(lower)) {
    return `${BUSINESS_CONTEXT.services[1].details}\n\nThis is how Fortune 500 companies manage customer relationships — we bring that same power to your business, configured for your specific workflow. Interested in learning more?`;
  }

  // Email/SMS specific
  if (/email|sms|text|messaging|newsletter|campaign|marketing auto/i.test(lower)) {
    return `${BUSINESS_CONTEXT.services[2].details}\n\nWe create automated flows for welcome sequences, appointment reminders, promotional campaigns, and re-engagement — all running on autopilot. Want details?`;
  }

  // Pricing / cost
  if (/pric|cost|how much|expensive|budget|afford|invest|pay|charge|fee/i.test(lower)) {
    return BUSINESS_CONTEXT.pricing + "\n\nThe best way to get a clear picture is to book a free consultation — we'll put together a custom plan based on your specific needs.";
  }

  // Timeline / setup
  if (/how long|timeline|setup|start|begin|when.*ready|how fast|time.*take/i.test(lower)) {
    return BUSINESS_CONTEXT.setup + "\n\nWant to get started? Book a free consultation and we'll map out a timeline for you.";
  }

  // Consultation / booking
  if (/consult|book|meeting|call|schedule|appointment|talk|speak|chat with/i.test(lower)) {
    return BUSINESS_CONTEXT.consultation + "\n\nIt's just a friendly conversation about your business — no pressure, no sales pitch.";
  }

  // Team / who
  if (/team|who (are|is)|founder|people|staff|about you/i.test(lower)) {
    return BUSINESS_CONTEXT.team + "\n\nWe're all based right here in Arizona and passionate about helping local businesses succeed.";
  }

  // Industry
  if (/industr|what (kind|type).*business|who.*work with|real estate|contract|plumb|dental|restaurant/i.test(lower)) {
    return BUSINESS_CONTEXT.industries + "\n\nIf your business involves leads, customers, and follow-ups, we can almost certainly help.";
  }

  // Tech skill required
  if (/tech|technical|complic|difficult|hard|learn|training|skill/i.test(lower)) {
    return BUSINESS_CONTEXT.techLevel + "\n\nWe also provide ongoing support, so if you ever get stuck, we're just a call away.";
  }

  // Location
  if (/where|location|based|local|arizona|phoenix|tucson|scottsdale/i.test(lower)) {
    return "We're based right here in Arizona! We work with businesses across the state — Phoenix, Tucson, Scottsdale, Mesa, and everywhere in between. Being local means we understand the market and we're always just a phone call away.";
  }

  // ROI / results
  if (/roi|return|results|worth|benefit|save|value/i.test(lower)) {
    return "Our clients see an average 3x return on their investment. We track real numbers — hours saved, leads captured, deals closed. Most clients see positive ROI within the first 30-60 days. Want to see how it could work for your business?";
  }

  // Replace employees
  if (/replace|employee|staff|fire|job|worker/i.test(lower)) {
    return "Not at all — automation doesn't replace your team, it empowers them. It handles the boring, repetitive stuff (data entry, follow-up emails, scheduling) so your people can focus on what they're actually good at: building relationships, closing deals, and doing creative work.";
  }

  // Contact
  if (/contact|email|reach|get.?in.?touch|phone/i.test(lower)) {
    return `You can reach us at ${BUSINESS_CONTEXT.email}, or head to our Contact page to send us a message. You can also book a free consultation directly through our site. We respond to every message personally — no bots, no auto-replies!`;
  }

  // Thanks
  if (/thank|thanks|thx|appreciate/i.test(lower)) {
    return "You're welcome! If you have any other questions, feel free to ask. And whenever you're ready, that free consultation is always available — no pressure at all.";
  }

  // Goodbye
  if (/bye|goodbye|see you|later|gotta go/i.test(lower)) {
    return "Thanks for stopping by! If you think of any other questions later, we're always here. Have a great day!";
  }

  // Automation general
  if (/automat|what is|how does it work|explain/i.test(lower)) {
    return "Business automation is like setting up dominoes — you set up systems that handle repetitive tasks for you automatically. Things like sending follow-up emails, posting on social media, updating records, and reminding clients about appointments. You set it up once, and it runs 24/7. It's like having a super-reliable assistant who never forgets anything. Want to know how it could work for your specific business?";
  }

  // Fallback — still helpful
  return "That's a great question! I can help with info about our services, pricing, setup timeline, or what industries we work with. If you need something more specific, I'd recommend booking a free consultation — our team can give you personalized guidance for your exact situation. What else can I help with?";
}

const QUICK_REPLIES = [
  { label: "What services do you offer?", key: "services" },
  { label: "How much does it cost?", key: "pricing" },
  { label: "Book a free consultation", key: "consultation" },
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! I'm the Arizona Automated assistant. Ask me anything about our services, pricing, or how we can help your business.",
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

  const respond = useCallback((userText: string) => {
    setIsTyping(true);
    const response = findBestResponse(userText);
    // Variable delay based on response length to feel natural
    const delay = Math.min(600 + response.length * 3, 2000);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: response, sender: "bot" },
      ]);
      setIsTyping(false);
    }, delay);
  }, []);

  const handleQuickReply = (key: string, label: string) => {
    setShowQuickReplies(false);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: label, sender: "user" },
    ]);
    respond(label);
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setShowQuickReplies(false);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text, sender: "user" },
    ]);
    setInput("");
    respond(text);
  };

  return (
    <>
      {/* Chat Button — right side */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent-blue text-white rounded-full shadow-xl shadow-accent-blue/30 flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
            <div className="bg-accent-blue text-white p-4 flex items-center gap-3 flex-shrink-0">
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
                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-accent-blue text-white rounded-2xl rounded-br-md"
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
                      className="px-3 py-1.5 text-xs font-heading font-semibold bg-accent-blue/10 text-accent-blue rounded-full border border-accent-blue/20 hover:bg-accent-blue hover:text-white transition-colors cursor-pointer"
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
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-input-border bg-input-bg text-foreground text-sm placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent-blue"
                aria-label="Chat message"
              />
              <button
                type="submit"
                className="p-2.5 bg-accent-blue text-white rounded-xl hover:bg-accent-blue-light transition-all cursor-pointer"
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
