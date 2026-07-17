'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  Phone, PhoneCall, PhoneOff, Clock, CheckCircle, XCircle,
  User, Volume2, BarChart3, Play, Pause, RotateCcw, Mic, MicOff,
  MessageSquare,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const subTabs = ['Dashboard', 'Call Queue', 'Live Calls', 'Completed', 'Missed'];

const IndianNames = [
  'Aarav Patel', 'Vivaan Sharma', 'Aditya Mehta', 'Vihaan Kumar', 'Arjun Reddy',
  'Sai Krishnan', 'Reyansh Gupta', 'Ayaan Shah', 'Krishna Iyer', 'Ishaan Verma',
  'Priya Singh', 'Ananya Nair', 'Diya Kapoor', 'Myra Joshi', 'Saanvi Bhat',
  'Aisha Khan', 'Neha Agarwal', 'Pooja Tiwari', 'Kavya Rao', 'Riya Chatterjee',
  'Rohan Malhotra', 'Varun Saxena', 'Nikhil Bose', 'Karan Bajaj', 'Siddharth Menon',
  'Tanvi Deshmukh', 'Shreya Pillai', 'Megha Kulkarni', 'Deepa Rajan', 'Lakshmi Iyer',
  'Manish Pandey', 'Ashish Tripathi', 'Rajesh Sinha', 'Sanjay Mishra', 'Sunil Chauhan',
  'Prakash Jha', 'Vikram Chauhan', 'Hemant Kumar', 'Naveen Babu', 'Gaurav Srivastava',
  'Amitabh Dubey', 'Rahul Yadav', 'Suresh Raina', 'Deepak Thakur', 'Manoj Tiwari',
  'Sunita Devi', 'Geeta Sharma', 'Usha Pandey', 'Sarojini Naidu', 'Kamla Bajaj',
  'Priti Zinta', 'Alka Yagnik', 'Mandira Bedi', 'Juhi Chawla', 'Lara Dutta',
];

const PhonePrefixes = ['+91 98', '+91 87', '+91 76', '+91 65', '+91 89', '+91 90', '+91 70', '+91 82', '+91 91', '+91 85'];

const CallOutcomes = [
  { label: 'Connected', color: '#22C55E' },
  { label: 'Voicemail', color: '#F59E0B' },
  { label: 'No Answer', color: '#EF4444' },
  { label: 'Callback Requested', color: '#3B82F6' },
  { label: 'Interested', color: '#22C55E' },
  { label: 'Not Interested', color: '#EF4444' },
];

const Sentiments = [
  { label: 'Positive', emoji: '\u{1F60A}', color: '#22C55E' },
  { label: 'Neutral', emoji: '\u{1F610}', color: '#94A3B8' },
  { label: 'Negative', emoji: '\u{1F61E}', color: '#EF4444' },
];

const Summaries = [
  'Discussed MBA program admission. Parent showed interest in fee structure and placement records. Will send brochure via email. Follow-up scheduled for next week.',
  'Inquiry about B.Tech Computer Science. Student is currently in 12th grade. Explained eligibility criteria and entrance exam details. Call ended positively.',
  'Alumni calling for MBA executive program. 8 years work experience. Interested in weekend batch. Sent detailed course curriculum and fee structure.',
  'Parent inquiring about nursery admission. Child is 3.5 years old. Explained admission process and shared school tour details. Will visit campus next Saturday.',
  'Prospective student asking about scholarship programs. Family income qualifies for merit-based scholarship. Shared application form and deadline details.',
  'Corporate training manager seeking customized leadership program. 40 employees to be trained. Discussed pricing for bulk enrollment. Proposal to be sent.',
  'Called for admission confirmation. Student has accepted offer letter and will complete fee payment by Friday. Shared bank details and payment link.',
  'Parent concerned about hostel facilities for daughter. Detailed the security measures, CCTV surveillance, and warden availability. Reassured about safety protocols.',
  'Discussed PhD program in Biotechnology with research scholar. Explained guide allocation and lab facilities. Will schedule campus visit for lab tour.',
  'Follow-up call regarding pending application. Applicant needed clarification on document submission. Shared checklist and deadline extensions.',
  'Student interested in dual degree program (BBA + MBA). Explained 5-year curriculum structure and career outcomes. Will send comparison with standalone programs.',
  'Parent unhappy with mid-term results. Discussed remedial coaching options and counselor support. Agreed to parent-teacher meeting next week.',
  'Corporate partner calling for campus placement coordination. Looking to hire 25 fresh graduates for their tech division. Shared placement cell contact.',
  'Alumni donation pledge for scholarship fund. Will contribute 5 lakhs annually. Shared tax benefit details and recognition plaque information.',
  'Prospective student comparing our university with competitors. Highlighted unique selling points including faculty credentials and industry partnerships.',
  'Parent requesting financial aid for economically weaker section. Explained EWS quota and required documentation. Will follow up with admission office.',
  'Industry professional interested in part-time MCA program. Discussed flexible scheduling and online module options. Very positive response.',
  'Student calling about exchange program with European universities. Detailed eligibility, selection process, and semester abroad opportunities.',
  'Concerned parent about recent campus incident. Addressed safety concerns and explained immediate measures taken. Provided direct line to administration.',
  'School principal calling for academic partnership MOU. Discussed joint certification programs and teacher training workshops. Meeting scheduled.',
];

function generatePhoneNumber() {
  const prefix = PhonePrefixes[Math.floor(Math.random() * PhonePrefixes.length)];
  let num = prefix + ' ';
  for (let i = 0; i < 8; i++) num += Math.floor(Math.random() * 10);
  return num;
}

function randomDuration() {
  const min = Math.floor(Math.random() * 15);
  const sec = Math.floor(Math.random() * 60);
  return min * 60 + sec;
}

function formatDuration(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function generateCalls(count) {
  const calls = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const outcome = CallOutcomes[Math.floor(Math.random() * CallOutcomes.length)];
    const sentiment = Sentiments[Math.floor(Math.random() * Sentiments.length)];
    const duration = randomDuration();
    const minutesAgo = Math.floor(Math.random() * 1440);
    const callTime = now - minutesAgo * 60 * 1000;
    const aiScore = Math.floor(Math.random() * 40) + 60;
    const isCompleted = outcome.label !== 'No Answer';
    const isMissed = outcome.label === 'No Answer';
    calls.push({
      id: `call-${i + 1}`,
      contact: IndianNames[i % IndianNames.length],
      phone: generatePhoneNumber(),
      institution: ['Delhi Public School', 'St. Xavier College', 'IIT Madras', 'Amity University', 'SRM Institute', 'Lovely Professional University', 'Manipal Academy', 'VIT Vellore', 'BITS Pilani', 'Christ University'][i % 10],
      duration,
      outcome,
      sentiment,
      aiScore,
      summary: Summaries[i % Summaries.length],
      timestamp: callTime,
      completed: isCompleted && !isMissed,
      missed: isMissed,
      queued: minutesAgo > 1300 && minutesAgo < 1400,
      live: false,
      priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
      scheduledTime: new Date(callTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    });
  }
  return calls;
}

const allCalls = generateCalls(55);

const chartData = [
  { name: 'Mon', calls: 48, connected: 32 },
  { name: 'Tue', calls: 56, connected: 41 },
  { name: 'Wed', calls: 62, connected: 45 },
  { name: 'Thu', calls: 45, connected: 30 },
  { name: 'Fri', calls: 71, connected: 52 },
  { name: 'Sat', calls: 38, connected: 25 },
  { name: 'Sun', calls: 22, connected: 15 },
];

const customTooltipStyle = {
  background: 'rgba(15, 23, 42, 0.9)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '12px',
  color: 'white',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
};

const sentimentPieData = [
  { name: 'Positive', value: 34, color: '#22C55E' },
  { name: 'Neutral', value: 14, color: '#94A3B8' },
  { name: 'Negative', value: 7, color: '#EF4444' },
];

function WaveformAnimation({ active }) {
  return (
    <div className="flex items-center gap-[2px] h-5">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full transition-all"
          style={{
            background: active ? '#22C55E' : '#374151',
            height: active ? `${8 + Math.sin(Date.now() / 200 + i * 0.6) * 8}px` : '4px',
            animation: active ? `waveBar 0.8s ease-in-out ${i * 0.05}s infinite alternate` : 'none',
            opacity: active ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );
}

function LiveCallCard({ call, onEnd, onMute }) {
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  const handleMute = () => {
    setMuted(!muted);
    if (onMute) onMute(call.id);
  };

  return (
    <div className="rounded-2xl bg-[#0a1628]/80 border border-[#22C55E]/30 p-5 relative overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#22C55E] to-[#3B82F6]" />
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#22C55E]/15 flex items-center justify-center">
            <PhoneCall size={20} className="text-[#22C55E]" />
          </div>
          <div>
            <p className="text-[14px] font-bold text-white">{call.contact}</p>
            <p className="text-[11px] text-[#94A3B8]">{call.phone}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusDot status="active" />
          <span className="text-[11px] text-[#22C55E] font-medium">In Progress</span>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4 px-3 py-2 rounded-xl bg-white/[0.03]">
        <WaveformAnimation active={!muted} />
        <div className="flex-1" />
        <div className="flex items-center gap-1.5">
          <Clock size={12} className="text-[#94A3B8]" />
          <span className="text-[13px] font-mono font-bold text-white">{formatDuration(elapsed)}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 rounded-lg bg-white/[0.04] px-3 py-2 text-center">
          <p className="text-[10px] text-[#94A3B8] mb-0.5">AI Status</p>
          <p className="text-[12px] font-semibold text-[#22C55E]">Listening</p>
        </div>
        <div className="flex-1 rounded-lg bg-white/[0.04] px-3 py-2 text-center">
          <p className="text-[10px] text-[#94A3B8] mb-0.5">Sentiment</p>
          <p className="text-[12px] font-semibold text-white">Positive</p>
        </div>
        <div className="flex-1 rounded-lg bg-white/[0.04] px-3 py-2 text-center">
          <p className="text-[10px] text-[#94A3B8] mb-0.5">Priority</p>
          <p className="text-[12px] font-semibold text-[#F59E0B]">{call.priority}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleMute}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-semibold transition-all ${
            muted
              ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 hover:bg-[#F59E0B]/25'
              : 'bg-white/[0.06] text-[#94A3B8] border border-white/[0.08] hover:bg-white/[0.1]'
          }`}
        >
          {muted ? <MicOff size={14} /> : <Mic size={14} />}
          {muted ? 'Unmute' : 'Mute'}
        </button>
        <button
          onClick={() => onEnd(call.id)}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30 text-[12px] font-semibold hover:bg-[#EF4444]/25 transition-all"
        >
          <PhoneOff size={14} />
          End Call
        </button>
      </div>
    </div>
  );
}

function CompletedRow({ call, expanded, onToggle }) {
  return (
    <>
      <tr
        className="border-b border-white/[0.04] hover:bg-white/[0.02] cursor-pointer transition-colors"
        onClick={onToggle}
      >
        <td className="px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center flex-shrink-0">
              <User size={12} className="text-[#94A3B8]" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-white truncate">{call.contact}</p>
              <p className="text-[10px] text-[#94A3B8] truncate">{call.phone}</p>
            </div>
          </div>
        </td>
        <td className="px-4 py-3 text-[12px] text-white font-mono">{formatDuration(call.duration)}</td>
        <td className="px-4 py-3">
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
            style={{ background: `${call.outcome.color}18`, color: call.outcome.color }}
          >
            {call.outcome.label}
          </span>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[14px]">{call.sentiment.emoji}</span>
            <span className="text-[11px]" style={{ color: call.sentiment.color }}>{call.sentiment.label}</span>
          </div>
        </td>
        <td className="px-4 py-3">
          <p className={`text-[11px] text-[#94A3B8] ${expanded ? '' : 'line-clamp-2'}`}>
            {expanded ? call.summary : call.summary.substring(0, 100) + '...'}
          </p>
        </td>
        <td className="px-4 py-3">
          <span
            className="text-[12px] font-bold"
            style={{ color: call.aiScore >= 80 ? '#22C55E' : call.aiScore >= 65 ? '#F59E0B' : '#EF4444' }}
          >
            {call.aiScore}
          </span>
        </td>
      </tr>
      {expanded && (
        <tr className="border-b border-white/[0.04]">
          <td colSpan={6} className="px-4 py-3 bg-white/[0.015]">
            <div className="flex items-start gap-3">
              <MessageSquare size={14} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[11px] font-semibold text-white mb-1">AI Summary</p>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">{call.summary}</p>
                <p className="text-[10px] text-[#94A3B8]/60 mt-2">{timeAgo(call.timestamp)}</p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function AICallingPage() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [allCallsState] = useState(allCalls);
  const [expandedRow, setExpandedRow] = useState(null);
  const [liveCalls, setLiveCalls] = useState([]);
  const [retryFeedback, setRetryFeedback] = useState({});

  const completedCalls = allCallsState.filter(c => c.completed);
  const missedCalls = allCallsState.filter(c => c.missed);
  const queuedCalls = allCallsState.filter(c => c.queued || (!c.completed && !c.missed && !c.live));
  const recentCalls = [...allCallsState].sort((a, b) => b.timestamp - a.timestamp).slice(0, 8);

  const totalCalls = allCallsState.length;
  const completedCount = completedCalls.length;
  const avgDuration = Math.round(completedCalls.reduce((s, c) => s + c.duration, 0) / completedCalls.length);
  const successRate = Math.round((completedCalls.length / totalCalls) * 100);
  const aiAccuracy = 87;

  const handleStartLiveCall = useCallback((call) => {
    setLiveCalls(prev => [...prev, { ...call, live: true }]);
  }, []);

  const handleEndLiveCall = useCallback((callId) => {
    setLiveCalls(prev => prev.filter(c => c.id !== callId));
  }, []);

  const handleRetryMissed = useCallback((callId) => {
    setRetryFeedback(prev => ({ ...prev, [callId]: true }));
    setTimeout(() => {
      setRetryFeedback(prev => ({ ...prev, [callId]: false }));
    }, 2000);
  }, []);

  const startLiveSimulation = useCallback(() => {
    const queued = [...queuedCalls];
    if (queued.length === 0) return;
    const toLive = queued.slice(0, 3).map(c => ({ ...c, live: true }));
    setLiveCalls(toLive);
  }, [queuedCalls]);

  return (
    <div className="space-y-5">
      <style>{`
        @keyframes waveBar {
          0% { height: 4px; }
          50% { height: 18px; }
          100% { height: 6px; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .animate-blink { animation: blink 1.5s ease-in-out infinite; }
        @keyframes slideUp {
          from { transform: translateY(8px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.7; }
          50% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.7; }
        }
        .pulse-ring { animation: pulse-ring 2s ease-in-out infinite; }
        .calling-scroll::-webkit-scrollbar { height: 4px; width: 4px; }
        .calling-scroll::-webkit-scrollbar-track { background: transparent; }
        .calling-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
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
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }
      `}</style>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-[0_4px_16px_rgba(37,99,235,0.3)]">
              <Phone size={18} className="text-white" />
            </div>
            AI Calling
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">AI-powered voice outreach and lead engagement</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={startLiveSimulation}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white text-[12px] font-semibold hover:from-[#16A34A] hover:to-[#15803D] transition-all shadow-[0_4px_16px_rgba(34,197,94,0.3)]"
          >
            <PhoneCall size={14} />
            Start Batch Call
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 calling-scroll">
        {subTabs.map(tab => {
          const count = tab === 'Call Queue' ? queuedCalls.length
            : tab === 'Live Calls' ? liveCalls.length
            : tab === 'Completed' ? completedCalls.length
            : tab === 'Missed' ? missedCalls.length
            : null;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[12px] font-medium whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-[#2563EB]/15 text-[#3B82F6] border border-[#2563EB]/30'
                  : 'text-[#94A3B8] bg-white/[0.03] border border-transparent hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {tab === 'Call Queue' && <Phone size={13} />}
              {tab === 'Live Calls' && <PhoneCall size={13} />}
              {tab === 'Completed' && <CheckCircle size={13} />}
              {tab === 'Missed' && <PhoneOff size={13} />}
              {tab === 'Dashboard' && <BarChart3 size={13} />}
              {tab}
              {count !== null && (
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                  activeTab === tab ? 'bg-[#2563EB]/20 text-[#3B82F6]' : 'bg-white/[0.06] text-[#94A3B8]'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab === 'Dashboard' && (
        <div className="space-y-5 animate-slideUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <KPICard title="Total Calls" value={totalCalls} change={12} icon={Phone} color="#2563EB" delay={0} />
            <KPICard title="Completed" value={completedCount} change={8} icon={CheckCircle} color="#22C55E" delay={100} />
            <KPICard title="Avg Duration" value={formatDuration(avgDuration)} icon={Clock} color="#F59E0B" delay={200} />
            <KPICard title="Success Rate" value={`${successRate}`} suffix="%" change={5} icon={PhoneCall} color="#7C3AED" delay={300} />
            <KPICard title="AI Accuracy" value={aiAccuracy} suffix="%" change={3} icon={Volume2} color="#EC4899" delay={400} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <GlassCard className="lg:col-span-2" hover={false}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-[14px] font-bold text-white">Call Volume</h3>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5">This week's calling activity</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" />
                    <span className="text-[10px] text-[#94A3B8]">Total</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#22C55E]" />
                    <span className="text-[10px] text-[#94A3B8]">Connected</span>
                  </div>
                </div>
              </div>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                    <Bar dataKey="calls" fill="#2563EB" radius={[6, 6, 0, 0]} maxBarSize={36} />
                    <Bar dataKey="connected" fill="#22C55E" radius={[6, 6, 0, 0]} maxBarSize={36} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard hover={false}>
              <h3 className="text-[14px] font-bold text-white mb-2">Sentiment Distribution</h3>
              <p className="text-[11px] text-[#94A3B8] mb-5">AI-analyzed call sentiment</p>
              <div className="space-y-4">
                {sentimentPieData.map(s => {
                  const total = sentimentPieData.reduce((a, b) => a + b.value, 0);
                  const pct = Math.round((s.value / total) * 100);
                  return (
                    <div key={s.name}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-sm" style={{ background: s.color }} />
                          <span className="text-[12px] font-medium text-white">{s.name}</span>
                        </div>
                        <span className="text-[12px] font-bold text-white">{s.value}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: s.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.04]">
                <h4 className="text-[12px] font-semibold text-white mb-3">Outcome Breakdown</h4>
                <div className="space-y-2">
                  {CallOutcomes.map(o => {
                    const count = allCallsState.filter(c => c.outcome.label === o.label).length;
                    return (
                      <div key={o.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ background: o.color }} />
                          <span className="text-[11px] text-[#94A3B8]">{o.label}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-white">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </div>

          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-bold text-white">Recent Calls</h3>
              <button
                onClick={() => setActiveTab('Completed')}
                className="text-[11px] text-[#3B82F6] font-medium hover:underline"
              >
                View All
              </button>
            </div>
            <div className="overflow-x-auto calling-scroll">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Contact</th>
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Duration</th>
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Outcome</th>
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Sentiment</th>
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Score</th>
                    <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCalls.map(call => (
                    <tr key={call.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                            <User size={12} className="text-[#94A3B8]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-white truncate">{call.contact}</p>
                            <p className="text-[10px] text-[#94A3B8] truncate">{call.institution}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[12px] text-white font-mono">{formatDuration(call.duration)}</td>
                      <td className="px-4 py-3">
                        <span
                          className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: `${call.outcome.color}18`, color: call.outcome.color }}
                        >
                          {call.outcome.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[14px]">{call.sentiment.emoji}</span>
                          <span className="text-[11px]" style={{ color: call.sentiment.color }}>{call.sentiment.label}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="text-[12px] font-bold"
                          style={{ color: call.aiScore >= 80 ? '#22C55E' : call.aiScore >= 65 ? '#F59E0B' : '#EF4444' }}
                        >
                          {call.aiScore}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-[#94A3B8]">{timeAgo(call.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'Call Queue' && (
        <div className="space-y-4 animate-slideUp">
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[14px] font-bold text-white">Call Queue</h3>
                <p className="text-[11px] text-[#94A3B8] mt-0.5">{queuedCalls.length} contacts waiting to be called</p>
              </div>
              <button
                onClick={startLiveSimulation}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30 text-[12px] font-semibold hover:bg-[#22C55E]/25 transition-all"
              >
                <PhoneCall size={13} />
                Call Next 3
              </button>
            </div>

            <div className="space-y-2">
              {queuedCalls.map((call, idx) => (
                <div
                  key={call.id}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center flex-shrink-0 group-hover:bg-white/[0.08]">
                    <User size={14} className="text-[#94A3B8]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] font-semibold text-white truncate">{call.contact}</p>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          call.priority === 'High' ? 'bg-[#EF4444]/15 text-[#EF4444]' :
                          call.priority === 'Medium' ? 'bg-[#F59E0B]/15 text-[#F59E0B]' :
                          'bg-[#94A3B8]/15 text-[#94A3B8]'
                        }`}
                      >
                        {call.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-[10px] text-[#94A3B8]">{call.phone}</p>
                      <span className="text-[10px] text-[#94A3B8]/40">|</span>
                      <p className="text-[10px] text-[#94A3B8]">{call.institution}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] text-[#94A3B8]">Scheduled</p>
                      <p className="text-[12px] font-mono text-white">{call.scheduledTime}</p>
                    </div>
                    <div className="w-px h-8 bg-white/[0.06] hidden sm:block" />
                    <button
                      onClick={() => handleStartLiveCall(call)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#22C55E]/10 text-[#22C55E] text-[11px] font-semibold hover:bg-[#22C55E]/20 transition-all border border-[#22C55E]/20"
                    >
                      <Phone size={11} />
                      Call
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'Live Calls' && (
        <div className="space-y-5 animate-slideUp">
          {liveCalls.length === 0 ? (
            <GlassCard hover={false}>
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
                  <PhoneCall size={28} className="text-[#94A3B8]" />
                </div>
                <h3 className="text-[15px] font-bold text-white mb-2">No Active Calls</h3>
                <p className="text-[12px] text-[#94A3B8] mb-5">Start a batch call or pick from the queue to begin AI calling</p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setActiveTab('Call Queue')}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Phone size={13} />
                    Go to Queue
                  </button>
                  <button
                    onClick={startLiveSimulation}
                    className="btn-primary flex items-center gap-2"
                  >
                    <PhoneCall size={13} />
                    Start Batch
                  </button>
                </div>
              </div>
            </GlassCard>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#22C55E] animate-blink" />
                  <h3 className="text-[14px] font-bold text-white">{liveCalls.length} Active {liveCalls.length === 1 ? 'Call' : 'Calls'}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04]">
                    <Volume2 size={12} className="text-[#22C55E]" />
                    <span className="text-[11px] text-[#94A3B8]">AI Engine</span>
                    <StatusDot status="active" size="xs" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {liveCalls.map(call => (
                  <LiveCallCard
                    key={call.id}
                    call={call}
                    onEnd={handleEndLiveCall}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'Completed' && (
        <div className="space-y-4 animate-slideUp">
          <GlassCard hover={false} padding={false}>
            <div className="px-5 pt-5 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-[14px] font-bold text-white">Completed Calls</h3>
                <p className="text-[11px] text-[#94A3B8] mt-0.5">{completedCalls.length} calls with AI summaries</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04]">
                  <span className="text-[11px] text-[#94A3B8]">Avg Score:</span>
                  <span className="text-[12px] font-bold text-[#22C55E]">
                    {Math.round(completedCalls.reduce((s, c) => s + c.aiScore, 0) / completedCalls.length)}
                  </span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto calling-scroll">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Contact</th>
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Duration</th>
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Outcome</th>
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Sentiment</th>
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Summary</th>
                    <th className="text-left px-4 py-3 text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {completedCalls.map(call => (
                    <CompletedRow
                      key={call.id}
                      call={call}
                      expanded={expandedRow === call.id}
                      onToggle={() => setExpandedRow(expandedRow === call.id ? null : call.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'Missed' && (
        <div className="space-y-4 animate-slideUp">
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[14px] font-bold text-white">Missed Calls</h3>
                <p className="text-[11px] text-[#94A3B8] mt-0.5">{missedCalls.length} unanswered calls to retry</p>
              </div>
            </div>

            <div className="space-y-2">
              {missedCalls.map(call => (
                <div
                  key={call.id}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EF4444]/10 flex items-center justify-center flex-shrink-0">
                    <PhoneOff size={14} className="text-[#EF4444]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] font-semibold text-white truncate">{call.contact}</p>
                      <span className="text-[10px] text-[#EF4444] bg-[#EF4444]/10 px-1.5 py-0.5 rounded font-medium">{call.outcome.label}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-[10px] text-[#94A3B8]">{call.phone}</p>
                      <span className="text-[10px] text-[#94A3B8]/40">|</span>
                      <p className="text-[10px] text-[#94A3B8]">{call.institution}</p>
                      <span className="text-[10px] text-[#94A3B8]/40">|</span>
                      <p className="text-[10px] text-[#94A3B8]">{timeAgo(call.timestamp)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {retryFeedback[call.id] ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#22C55E]/10 text-[#22C55E] text-[11px] font-semibold animate-slideUp">
                        <CheckCircle size={12} />
                        Queued
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRetryMissed(call.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB]/10 text-[#3B82F6] text-[11px] font-semibold hover:bg-[#2563EB]/20 transition-all border border-[#2563EB]/20"
                      >
                        <RotateCcw size={11} />
                        Retry
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
