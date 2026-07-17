'use client';
import { useState, useRef, useEffect } from 'react';
import {
  Sparkles, Send, Bot, User, Copy, RotateCcw, ThumbsUp, ThumbsDown,
  Lightbulb, TrendingUp, Users, Megaphone, Target, BarChart3, MessageSquare,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';

const AI_RESPONSES = [
  "Based on your current campaign performance, I recommend increasing your Meta Ads budget by 15% for the admissions campaign. Your cost-per-lead has dropped to ₹127 this week — well below the industry average of ₹210 for educational institutions. The high-intent audience segments in Tier 1 cities are performing exceptionally well, with a 4.2% CTR on the carousel creatives featuring campus infrastructure.",

  "Your top-performing content types are carousel posts and reels. Consider creating more video content showcasing student testimonials and campus life. Data shows that short-form video (15-30 seconds) generates 3.8x more engagement than static posts for education brands. I'd suggest a content calendar with 4 reels per week, mixing behind-the-scenes campus tours with alumni success stories.",

  "I've analyzed your lead scoring model and found a significant gap. Leads from Google Search Ads have a 68% higher conversion rate than social media leads, yet you're allocating 70% of your budget to social. I recommend rebalancing to 50/50 and implementing a progressive lead nurture sequence with 7 touchpoints over 21 days.",

  "Your email open rates are at 24.3% — above the education sector average of 19.7%. However, click-through rates can be improved. I suggest A/B testing subject lines with personalization tokens (student name, program interest) and adding interactive elements like countdown timers for application deadlines. Expected CTR improvement: 40-60%.",

  "Looking at your SEO performance, the pages targeting 'MBA admissions 2025' and 'best engineering colleges' are ranking on page 2. I recommend creating a comprehensive pillar page (3000+ words) with internal linking to 8-10 supporting blog posts. This topical authority approach can push these keywords to page 1 within 8-12 weeks.",

  "Your WhatsApp broadcast campaigns are outperforming email by 2.4x in conversion rate. The read rate is 94% vs email's 24%. I suggest building a WhatsApp-first nurture strategy with quick reply buttons for program inquiries, fee structure requests, and campus visit scheduling. Consider creating a chatbot flow for after-hours inquiries.",

  "Based on your competitor analysis, your main competitors are spending 40% more on YouTube pre-roll ads targeting the 17-22 age demographic. Your brand awareness in this segment is lagging. I recommend launching a YouTube Shorts campaign with student-created content — authentic, relatable content from current students tends to outperform polished ads by 2.1x in this demographic.",

  "Your landing page conversion rate is 3.2%, but the top quartile in education achieves 6.8%. I've identified three key friction points: the form has too many fields (reduce from 12 to 6), the page load time is 4.2 seconds (target under 2 seconds), and the CTA button lacks urgency. Implementing these changes could boost conversions by 80-110%.",
];

const SUGGESTIONS = [
  { icon: Megaphone, label: 'Suggest campaign ideas', color: '#3B82F6' },
  { icon: BarChart3, label: 'Analyze my performance', color: '#22C55E' },
  { icon: MessageSquare, label: 'Write social media content', color: '#7C3AED' },
  { icon: Target, label: 'Optimize my ads', color: '#F59E0B' },
  { icon: Users, label: 'Generate email sequence', color: '#EC4899' },
  { icon: TrendingUp, label: 'SEO recommendations', color: '#06B6D4' },
];

const QUICK_ACTIONS = [
  { label: 'Campaign Ideas', color: '#3B82F6' },
  { label: 'Content Strategy', color: '#7C3AED' },
  { label: 'Lead Scoring', color: '#22C55E' },
  { label: 'Ad Optimization', color: '#F59E0B' },
];

const CONVERSATIONS = [
  { id: 1, title: 'Admissions campaign strategy', time: '2 min ago', active: true },
  { id: 2, title: 'Social media content plan', time: '1 hour ago', active: false },
  { id: 3, title: 'Email nurture sequence', time: '3 hours ago', active: false },
  { id: 4, title: 'SEO audit recommendations', time: 'Yesterday', active: false },
  { id: 5, title: 'WhatsApp campaign setup', time: '2 days ago', active: false },
  { id: 6, title: 'YouTube ad strategy', time: '3 days ago', active: false },
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'user',
    content: 'I need help optimizing our admissions campaign for the upcoming session. We are a mid-size university targeting undergraduate students across India.',
    timestamp: '10:32 AM',
  },
  {
    id: 2,
    role: 'ai',
    content: "I'd be happy to help optimize your admissions campaign. Let me analyze your current setup first. Based on the data I can see, you're running Meta and Google Ads with a combined monthly budget of ₹8.5 lakhs. Here are my initial observations:\n\n• **Meta Ads** are driving volume but at a higher CPL (₹185)\n• **Google Search Ads** are more efficient (₹92 CPL) but limited by keyword competition\n• **Landing page** conversion is at 2.8%, below the 4% benchmark\n\nShall I focus on improving efficiency across all channels, or do you want to prioritize a specific platform?",
    timestamp: '10:33 AM',
  },
  {
    id: 3,
    role: 'user',
    content: "Let's focus on Meta Ads first. Our CPL has been rising steadily over the past 3 months and we need to bring it down without sacrificing lead quality.",
    timestamp: '10:35 AM',
  },
  {
    id: 4,
    role: 'ai',
    content: AI_RESPONSES[0],
    timestamp: '10:36 AM',
  },
  {
    id: 5,
    role: 'user',
    content: "That's insightful. What about our content strategy? We've been posting mostly static infographics and text posts on Instagram and LinkedIn.",
    timestamp: '10:40 AM',
  },
  {
    id: 6,
    role: 'ai',
    content: AI_RESPONSES[1],
    timestamp: '10:41 AM',
  },
  {
    id: 7,
    role: 'user',
    content: "Can you also look at our lead scoring? We're getting a lot of leads but the sales team says many are unqualified.",
    timestamp: '10:45 AM',
  },
  {
    id: 8,
    role: 'ai',
    content: AI_RESPONSES[2],
    timestamp: '10:46 AM',
  },
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-bounce" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-bounce" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );
}

function MessageBubble({ message, onCopy, onRegenerate, feedback, onFeedback }) {
  const isAI = message.role === 'ai';
  const [showActions, setShowActions] = useState(false);

  const renderContent = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
      }
      const lines = part.split('\n');
      return lines.map((line, j) => {
        if (line.startsWith('• ')) {
          return (
            <div key={`${i}-${j}`} className="flex items-start gap-2 ml-1 my-0.5">
              <span className="text-[#3B82F6] mt-1 text-[10px]">●</span>
              <span className="text-[#CBD5E1] text-[13px] leading-relaxed">{line.slice(2)}</span>
            </div>
          );
        }
        return <span key={`${i}-${j}`}>{line}{j < lines.length - 1 ? <br /> : ''}</span>;
      });
    });
  };

  return (
    <div
      className={`flex gap-3 animate-fadeIn group ${isAI ? 'justify-start' : 'justify-end'}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {isAI && (
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_2px_12px_rgba(59,130,246,0.3)]">
          <Sparkles size={14} className="text-white" />
        </div>
      )}

      <div className={`max-w-[75%] ${isAI ? '' : 'order-first'}`}>
        <div
          className={`rounded-2xl px-5 py-3.5 text-[13px] leading-relaxed ${
            isAI
              ? 'bg-white/[0.04] border border-white/[0.06] text-[#CBD5E1]'
              : 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_4px_20px_rgba(37,99,235,0.25)]'
          }`}
        >
          {isAI ? renderContent(message.content) : message.content}
        </div>

        <div className={`flex items-center gap-2 mt-1.5 ${isAI ? '' : 'justify-end'}`}>
          <span className="text-[10px] text-[#64748B]">{message.timestamp}</span>

          {isAI && showActions && (
            <div className="flex items-center gap-1 animate-fadeIn">
              <button
                onClick={() => onCopy(message.id)}
                className="p-1 rounded-md hover:bg-white/[0.06] text-[#64748B] hover:text-[#94A3B8] transition-all"
                title="Copy"
              >
                <Copy size={12} />
              </button>
              <button
                onClick={() => onRegenerate(message.id)}
                className="p-1 rounded-md hover:bg-white/[0.06] text-[#64748B] hover:text-[#94A3B8] transition-all"
                title="Regenerate"
              >
                <RotateCcw size={12} />
              </button>
              <button
                onClick={() => onFeedback(message.id, 'up')}
                className={`p-1 rounded-md transition-all ${
                  feedback === 'up'
                    ? 'bg-[#22C55E]/15 text-[#22C55E]'
                    : 'hover:bg-white/[0.06] text-[#64748B] hover:text-[#94A3B8]'
                }`}
                title="Helpful"
              >
                <ThumbsUp size={12} />
              </button>
              <button
                onClick={() => onFeedback(message.id, 'down')}
                className={`p-1 rounded-md transition-all ${
                  feedback === 'down'
                    ? 'bg-[#EF4444]/15 text-[#EF4444]'
                    : 'hover:bg-white/[0.06] text-[#64748B] hover:text-[#94A3B8]'
                }`}
                title="Not helpful"
              >
                <ThumbsDown size={12} />
              </button>
            </div>
          )}
        </div>
      </div>

      {!isAI && (
        <div className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center flex-shrink-0 mt-1">
          <User size={14} className="text-[#94A3B8]" />
        </div>
      )}
    </div>
  );
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [feedbackMap, setFeedbackMap] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeConversation, setActiveConversation] = useState(1);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const responseIndexRef = useRef(0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingText]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const typeResponse = (text) => {
    setIsTyping(true);
    setTypingText('');
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setTypingText(text.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setTypingText('');
        setMessages(prev => [
          ...prev,
          {
            id: Date.now(),
            role: 'ai',
            content: text,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
          },
        ]);
      }
    }, 12);

    return () => clearInterval(interval);
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const response = AI_RESPONSES[responseIndexRef.current % AI_RESPONSES.length];
    responseIndexRef.current++;
    typeResponse(response);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (label) => {
    const suggestionMessages = {
      'Suggest campaign ideas': 'Can you suggest innovative campaign ideas for our upcoming admissions season?',
      'Analyze my performance': 'Please analyze our current marketing performance and identify areas for improvement.',
      'Write social media content': 'Help me create engaging social media content for our education brand.',
      'Optimize my ads': 'How can we optimize our advertising spend for better ROI?',
      'Generate email sequence': 'Create a comprehensive email nurture sequence for prospective students.',
      'SEO recommendations': 'What SEO improvements should we prioritize for our website?',
    };

    const msg = suggestionMessages[label] || `Tell me about ${label.toLowerCase()}`;
    setInput(msg);
    inputRef.current?.focus();
  };

  const handleQuickAction = (label) => {
    const quickMessages = {
      'Campaign Ideas': 'Generate 5 creative campaign ideas for student admissions with projected KPIs',
      'Content Strategy': 'Build a 30-day content strategy for Instagram, LinkedIn, and YouTube',
      'Lead Scoring': 'Design an intelligent lead scoring model for our inquiry pipeline',
      'Ad Optimization': 'Analyze our ad campaigns and suggest optimizations to reduce CPL by 20%',
    };

    const msg = quickMessages[label] || label;
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: msg,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    };

    setMessages(prev => [...prev, userMessage]);

    const response = AI_RESPONSES[responseIndexRef.current % AI_RESPONSES.length];
    responseIndexRef.current++;
    typeResponse(response);
  };

  const handleCopy = (messageId) => {
    const msg = messages.find(m => m.id === messageId);
    if (msg) {
      navigator.clipboard.writeText(msg.content);
    }
  };

  const handleRegenerate = (messageId) => {
    if (isTyping) return;
    const response = AI_RESPONSES[responseIndexRef.current % AI_RESPONSES.length];
    responseIndexRef.current++;
    typeResponse(response);
  };

  const handleFeedback = (messageId, type) => {
    setFeedbackMap(prev => ({
      ...prev,
      [messageId]: prev[messageId] === type ? null : type,
    }));
  };

  return (
    <div className="flex h-[calc(100vh-2rem)] -mt-2 -mx-2">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce { animation: bounce 1s ease-in-out infinite; }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .animate-blink { animation: blink 1.5s ease-in-out infinite; }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 8px rgba(59,130,246,0.2); }
          50% { box-shadow: 0 0 20px rgba(59,130,246,0.4); }
        }
        .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .chat-scroll::-webkit-scrollbar { width: 4px; }
        .chat-scroll::-webkit-scrollbar-track { background: transparent; }
        .chat-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }
        .chat-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.15); }
        .sidebar-scroll::-webkit-scrollbar { width: 3px; }
        .sidebar-scroll::-webkit-scrollbar-track { background: transparent; }
        .sidebar-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 3px; }
        .glass-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .glass-card-static {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
        }
        .btn-primary {
          background: linear-gradient(135deg, #2563EB, #1D4ED8);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 10px 20px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
        }
        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(37, 99, 235, 0.4);
        }
        .btn-secondary {
          background: rgba(255,255,255,0.06);
          color: #94A3B8;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 10px 20px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }
        .input-glass {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 10px 16px;
          color: white;
          font-size: 12px;
          outline: none;
          transition: all 0.2s;
          width: 100%;
        }
        .input-glass::placeholder { color: #475569; }
        .input-glass:focus {
          border-color: rgba(37, 99, 235, 0.5);
          background: rgba(255,255,255,0.06);
        }
      `}</style>

      {/* Sidebar */}
      <div
        className={`flex-shrink-0 transition-all duration-300 overflow-hidden ${
          sidebarOpen ? 'w-[260px]' : 'w-0'
        } hidden lg:block`}
      >
        <div className="h-full w-[260px] border-r border-white/[0.06] bg-[#0a0f1a]/80 flex flex-col">
          <div className="p-4 border-b border-white/[0.06]">
            <button
              onClick={() => {
                setSidebarOpen(false);
                setActiveConversation(null);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white text-[12px] font-semibold hover:bg-white/[0.08] transition-all"
            >
              <Sparkles size={14} className="text-[#3B82F6]" />
              New Chat
            </button>
          </div>

          <div className="flex-1 overflow-y-auto sidebar-scroll p-3 space-y-1">
            <p className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider px-2 mb-2">Recent</p>
            {CONVERSATIONS.map(conv => (
              <button
                key={conv.id}
                onClick={() => setActiveConversation(conv.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all ${
                  activeConversation === conv.id
                    ? 'bg-white/[0.06] border border-white/[0.08]'
                    : 'hover:bg-white/[0.03] border border-transparent'
                }`}
              >
                <p className={`text-[12px] font-medium truncate ${
                  activeConversation === conv.id ? 'text-white' : 'text-[#94A3B8]'
                }`}>
                  {conv.title}
                </p>
                <p className="text-[10px] text-[#64748B] mt-0.5">{conv.time}</p>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] flex items-center justify-center">
                <User size={14} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white truncate">Admin</p>
                <p className="text-[10px] text-[#64748B]">Pro Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-[#0a0f1a]/50 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/[0.06] text-[#94A3B8] hover:text-white transition-all hidden lg:flex"
            >
              <MessageSquare size={16} />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] flex items-center justify-center shadow-[0_2px_12px_rgba(59,130,246,0.3)]">
                <Sparkles size={14} className="text-white" />
              </div>
              <div>
                <h2 className="text-[13px] font-bold text-white flex items-center gap-2">
                  AI Marketing Assistant
                  <span className="px-1.5 py-0.5 rounded-md bg-[#22C55E]/15 text-[#22C55E] text-[9px] font-bold uppercase">Live</span>
                </h2>
                <p className="text-[10px] text-[#64748B]">Education Gateway AI Engine</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
              <Lightbulb size={12} className="text-[#F59E0B]" />
              <span className="text-[10px] text-[#94A3B8]">Context: Admissions Campaign</span>
            </div>
          </div>
        </div>

        {/* Messages + Suggestions */}
        <div className="flex-1 flex overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto chat-scroll">
            <div className="max-w-[820px] mx-auto px-5 py-6 space-y-6">
              {messages.map(msg => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  onCopy={handleCopy}
                  onRegenerate={handleRegenerate}
                  feedback={feedbackMap[msg.id]}
                  onFeedback={handleFeedback}
                />
              ))}

              {isTyping && (
                <div className="flex gap-3 animate-fadeIn">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_2px_12px_rgba(59,130,246,0.3)] pulse-glow">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="max-w-[75%]">
                    {typingText ? (
                      <div className="rounded-2xl px-5 py-3.5 bg-white/[0.04] border border-white/[0.06] text-[13px] leading-relaxed text-[#CBD5E1]">
                        {typingText}
                        <span className="inline-block w-[2px] h-[14px] bg-[#3B82F6] ml-0.5 animate-blink align-middle" />
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                        <TypingIndicator />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggestions Panel */}
          <div className="w-[260px] flex-shrink-0 border-l border-white/[0.06] bg-[#0a0f1a]/40 overflow-y-auto sidebar-scroll hidden xl:block">
            <div className="p-4">
              <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-3 flex items-center gap-2">
                <Lightbulb size={12} />
                AI Suggestions
              </h3>
              <div className="space-y-2">
                {SUGGESTIONS.map((sug, i) => {
                  const Icon = sug.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(sug.label)}
                      className="w-full text-left px-3.5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.1] transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${sug.color}15` }}
                        >
                          <Icon size={13} style={{ color: sug.color }} />
                        </div>
                        <span className="text-[12px] font-medium text-[#94A3B8] group-hover:text-white transition-colors">
                          {sug.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.04]">
                <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-3">Quick Stats</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] text-[#94A3B8]">Messages today</span>
                    <span className="text-[12px] font-bold text-white">{messages.length}</span>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] text-[#94A3B8]">Avg response time</span>
                    <span className="text-[12px] font-bold text-[#22C55E]">1.2s</span>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] text-[#94A3B8]">Tokens used</span>
                    <span className="text-[12px] font-bold text-[#F59E0B]">2,847</span>
                  </div>
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] text-[#94A3B8]">Satisfaction</span>
                    <span className="text-[12px] font-bold text-[#3B82F6]">98%</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.04]">
                <h3 className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-3">Capabilities</h3>
                <div className="flex flex-wrap gap-1.5">
                  {['Campaign Analysis', 'Content Generation', 'SEO Audit', 'Ad Copy', 'Email Sequences', 'Lead Scoring', 'Social Media', 'Analytics'].map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.04] text-[10px] text-[#64748B] font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-white/[0.06] bg-[#0a0f1a]/60 backdrop-blur-xl">
          {/* Quick Actions */}
          <div className="px-5 pt-3 flex items-center gap-2 overflow-x-auto chat-scroll">
            {QUICK_ACTIONS.map((action, i) => (
              <button
                key={i}
                onClick={() => handleQuickAction(action.label)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-[11px] font-medium text-[#94A3B8] hover:text-white hover:bg-white/[0.06] hover:border-white/[0.1] transition-all whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: action.color }} />
                {action.label}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <div className="px-5 py-3">
            <div className="flex items-end gap-3 max-w-[820px] mx-auto">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything about marketing strategy..."
                  rows={1}
                  className="input-glass resize-none pr-12 py-3"
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                  }}
                />
                <div className="absolute right-2 bottom-2 flex items-center gap-1">
                  <span className={`text-[10px] font-medium ${input.length > 0 ? 'text-[#3B82F6]' : 'text-[#475569]'}`}>
                    {input.length}
                  </span>
                </div>
              </div>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className={`flex items-center justify-center w-11 h-11 rounded-xl transition-all flex-shrink-0 ${
                  input.trim() && !isTyping
                    ? 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_4px_16px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_24px_rgba(37,99,235,0.4)] hover:scale-105'
                    : 'bg-white/[0.04] text-[#475569] border border-white/[0.06]'
                }`}
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[10px] text-[#475569] text-center mt-2 max-w-[820px] mx-auto">
              AI-powered marketing assistant for educational institutions. Responses are generated based on your account data and industry benchmarks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
