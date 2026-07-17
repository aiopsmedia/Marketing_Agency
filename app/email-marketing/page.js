'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Mail, Send, Users, Eye, MousePointerClick, AlertTriangle, TrendingUp,
  Plus, Filter, Search, Clock, CheckCircle, Pause, FileText, BarChart3,
} from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatNumber, formatDate } from '../../lib/utils';

const subTabs = ['Campaigns', 'Subscribers', 'Templates', 'AI Writer', 'Automation'];

const emailStatusConfig = {
  Sent: { color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/10', dot: 'active' },
  Scheduled: { color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', dot: 'pending' },
  Draft: { color: 'text-[#94A3B8]', bg: 'bg-[#94A3B8]/10', dot: 'paused' },
  Paused: { color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', dot: 'failed' },
};

const templates = [
  { name: 'Welcome Series', color: '#2563EB', desc: 'Onboarding sequence for new subscribers' },
  { name: 'Newsletter', color: '#7C3AED', desc: 'Monthly digest with updates & insights' },
  { name: 'Event Invitation', color: '#EC4899', desc: 'Invitation templates for events & webinars' },
  { name: 'Promotional', color: '#22C55E', desc: 'Sales & promotional campaign layouts' },
  { name: 'Results Alert', color: '#F59E0B', desc: 'Results announcement & celebration emails' },
  { name: 'Re-engagement', color: '#EF4444', desc: 'Win-back inactive subscribers' },
];

const subscriberSegments = [
  { name: 'Active Parents', count: 12450, color: '#22C55E' },
  { name: 'Prospective Students', count: 8320, color: '#2563EB' },
  { name: 'Alumni Network', count: 6780, color: '#7C3AED' },
  { name: 'Faculty & Staff', count: 2150, color: '#F59E0B' },
  { name: 'Corporate Partners', count: 890, color: '#EC4899' },
  { name: 'Event Registrants', count: 3420, color: '#14B8A6' },
];

const aiTones = ['Professional', 'Friendly', 'Urgent', 'Casual', 'Formal', 'Excited'];

const emailAutomations = [
  { id: 'ea-1', name: 'Welcome Series', trigger: 'New Subscriber', status: 'Active', sent: 3420, openRate: 62.5, clickRate: 18.3, conversions: 312 },
  { id: 'ea-2', name: 'Admission Reminder', trigger: '7 Days Before Deadline', status: 'Active', sent: 8950, openRate: 48.2, clickRate: 12.7, conversions: 587 },
  { id: 'ea-3', name: 'Event Follow-up', trigger: 'After Event Attendance', status: 'Paused', sent: 2100, openRate: 55.1, clickRate: 22.4, conversions: 198 },
  { id: 'ea-4', name: 'Re-engagement Flow', trigger: 'Inactive 30 Days', status: 'Active', sent: 5600, openRate: 31.8, clickRate: 8.9, conversions: 145 },
  { id: 'ea-5', name: 'Newsletter Digest', trigger: 'Weekly Schedule', status: 'Active', sent: 24500, openRate: 41.3, clickRate: 15.6, conversions: 890 },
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

function StatusBadge({ status }) {
  const cfg = emailStatusConfig[status] || emailStatusConfig.Draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${cfg.color} ${cfg.bg}`}>
      <StatusDot status={cfg.dot} size="xs" />
      {status}
    </span>
  );
}

function ProgressBar({ value, max = 100, color = '#2563EB' }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function EmailMarketingPage() {
  const [data, setData] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('Campaigns');
  const [showRestriction, setShowRestriction] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [aiSubject, setAiSubject] = useState('');
  const [aiTone, setAiTone] = useState('Professional');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(false);

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const emailCampaigns = useMemo(() => {
    if (!data?.emailCampaigns) return [];
    return data.emailCampaigns;
  }, [data]);

  const filteredCampaigns = useMemo(() => {
    let result = emailCampaigns;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q));
    }
    if (statusFilter !== 'All') {
      result = result.filter(c => c.status === statusFilter);
    }
    return result;
  }, [emailCampaigns, searchQuery, statusFilter]);

  const totals = useMemo(() => {
    const sent = emailCampaigns.reduce((s, c) => s + c.sent, 0);
    const opens = emailCampaigns.reduce((s, c) => s + c.opens, 0);
    const clicks = emailCampaigns.reduce((s, c) => s + c.clicks, 0);
    const bounces = emailCampaigns.reduce((s, c) => s + c.bounces, 0);
    const unsubs = emailCampaigns.reduce((s, c) => s + c.unsubscribes, 0);
    const revenue = emailCampaigns.reduce((s, c) => s + c.revenue, 0);
    const openRate = sent > 0 ? ((opens / sent) * 100).toFixed(1) : 0;
    const clickRate = sent > 0 ? ((clicks / sent) * 100).toFixed(1) : 0;
    return { sent, openRate, clickRate, bounces, unsubs, revenue };
  }, [emailCampaigns]);

  const subscriberTotal = useMemo(() => {
    return subscriberSegments.reduce((s, seg) => s + seg.count, 0);
  }, []);

  const growthData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    let base = subscriberTotal - 4200;
    return months.map((m, i) => {
      base += Math.floor(Math.random() * 800 + 200);
      return { month: m, subscribers: base };
    });
  }, [subscriberTotal]);

  const chartData = useMemo(() => {
    if (!emailCampaigns.length) return [];
    return emailCampaigns.slice(0, 8).map(c => ({
      name: c.name.length > 12 ? c.name.substring(0, 12) + '...' : c.name,
      openRate: c.openRate,
      clickRate: c.clickRate,
      sent: c.sent,
    }));
  }, [emailCampaigns]);

  const handleGenerate = () => {
    if (!aiSubject.trim()) return;
    setAiGenerating(true);
    setTimeout(() => {
      setAiGenerating(false);
      setAiGenerated(true);
    }, 2000);
  };

  if (!data) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="glass-card-static p-6">
          <div className="skeleton h-8 w-48 mb-4" />
          <div className="skeleton h-4 w-72" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-4 w-24 mb-3" />
              <div className="skeleton h-8 w-20 mb-2" />
              <div className="skeleton h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <AdminRestrictionModal open={showRestriction} onClose={() => setShowRestriction(false)} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center">
              <Mail size={20} className="text-[#2563EB]" />
            </span>
            Email Marketing
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">AI-powered email campaigns, automation & subscriber management</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2 text-[13px]">
            <BarChart3 size={15} /> Reports
          </button>
          <button
            onClick={() => setShowRestriction(true)}
            className="btn-primary flex items-center gap-2 text-[13px]"
          >
            <Plus size={15} /> Send Email
          </button>
        </div>
      </div>

      <GlassCard padding={false}>
        <div className="flex items-center gap-1 px-4 pt-4 overflow-x-auto scrollbar-none">
          {subTabs.map(tab => {
            const icons = { Campaigns: Mail, Subscribers: Users, Templates: FileText, 'AI Writer': Send, Automation: Clock };
            const Icon = icons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all ${
                  activeSubTab === tab
                    ? 'bg-[#2563EB]/15 text-[#60A5FA] shadow-[0_0_12px_rgba(37,99,235,0.1)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <Icon size={14} />
                {tab}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {activeSubTab === 'Campaigns' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <KPICard title="Total Sent" value={totals.sent} icon={Send} color="#2563EB" change={14.2} delay={0} />
            <KPICard title="Open Rate" value={`${totals.openRate}%`} icon={Eye} color="#22C55E" change={3.8} delay={80} />
            <KPICard title="Click Rate" value={`${totals.clickRate}%`} icon={MousePointerClick} color="#7C3AED" change={2.1} delay={160} />
            <KPICard title="Bounces" value={totals.bounces} icon={AlertTriangle} color="#F59E0B" change={-5.3} delay={240} />
            <KPICard title="Unsubscribes" value={totals.unsubs} icon={Pause} color="#EF4444" change={-1.2} delay={320} />
            <KPICard title="Revenue" value={totals.revenue} icon={TrendingUp} color="#22C55E" change={18.7} prefix="₹" delay={400} />
          </div>

          <GlassCard padding={false}>
            <div className="p-4 border-b border-white/[0.04]">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Mail size={16} className="text-[#2563EB]" />
                  Email Campaigns
                </h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search campaigns..."
                      className="input-glass text-[12px] py-1.5 pl-8 pr-3 w-48"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="input-glass text-[12px] py-1.5 px-3"
                  >
                    <option value="All">All Status</option>
                    {Object.keys(emailStatusConfig).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.04]">
                    {['Name', 'Subject', 'Status', 'Subscribers', 'Open Rate', 'Click Rate', 'Bounces', 'Conversions', 'Sent Date'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCampaigns.slice(0, 20).map((campaign, i) => (
                    <tr key={campaign.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3">
                        <span className="text-[13px] font-medium text-white">{campaign.name}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[12px] text-[var(--color-text-secondary)] max-w-[200px] truncate block">{campaign.subject}</span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={campaign.status} />
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-[var(--color-text-secondary)] font-medium">{formatNumber(campaign.subscribers)}</span>
                      </td>
                      <td className="px-4 py-3 min-w-[120px]">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-[#22C55E] font-medium">{campaign.openRate}%</span>
                          <div className="flex-1"><ProgressBar value={campaign.openRate} color="#22C55E" /></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 min-w-[120px]">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-[#7C3AED] font-medium">{campaign.clickRate}%</span>
                          <div className="flex-1"><ProgressBar value={campaign.clickRate} color="#7C3AED" /></div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-[#F59E0B] font-medium">{formatNumber(campaign.bounces)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-[#2563EB] font-medium">{formatNumber(campaign.conversions)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[12px] text-[var(--color-text-muted)]">{formatDate(campaign.sentAt)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 size={16} className="text-[#2563EB]" />
              Campaign Performance Overview
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={customTooltipStyle} />
                  <Bar dataKey="openRate" fill="#22C55E" radius={[4, 4, 0, 0]} name="Open Rate %" />
                  <Bar dataKey="clickRate" fill="#7C3AED" radius={[4, 4, 0, 0]} name="Click Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}

      {activeSubTab === 'Subscribers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <KPICard title="Total Subscribers" value={subscriberTotal} icon={Users} color="#2563EB" change={8.4} delay={0} />
            <KPICard title="Active This Month" value={Math.floor(subscriberTotal * 0.72)} icon={CheckCircle} color="#22C55E" change={5.1} delay={80} />
            <KPICard title="Avg. Open Rate" value={`${totals.openRate}%`} icon={Eye} color="#7C3AED" change={3.2} delay={160} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-[#22C55E]" />
                Subscriber Growth
              </h3>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={customTooltipStyle} />
                    <Bar dataKey="subscribers" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Users size={16} className="text-[#7C3AED]" />
                Subscriber Segments
              </h3>
              <div className="space-y-4">
                {subscriberSegments.map(seg => {
                  const pct = subscriberTotal > 0 ? ((seg.count / subscriberTotal) * 100).toFixed(1) : 0;
                  return (
                    <div key={seg.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[13px] text-[var(--color-text-secondary)]">{seg.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] text-white font-semibold">{formatNumber(seg.count)}</span>
                          <span className="text-[11px] text-[var(--color-text-muted)]">{pct}%</span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: seg.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Templates' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Email Templates</h3>
              <p className="text-[12px] text-[var(--color-text-muted)] mt-1">Pre-built templates for your email campaigns</p>
            </div>
            <button
              onClick={() => setShowRestriction(true)}
              className="btn-primary flex items-center gap-2 text-[13px]"
            >
              <Plus size={15} /> New Template
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((tpl, i) => (
              <GlassCard key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
                <div className="h-36 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${tpl.color}15, ${tpl.color}08)` }}>
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${tpl.color}20 100%)` }} />
                  <div className="relative z-10 text-center">
                    <Mail size={32} style={{ color: tpl.color }} className="mx-auto mb-2" />
                    <div className="w-16 h-1.5 rounded-full mx-auto" style={{ background: `${tpl.color}40` }} />
                    <div className="w-24 h-1 rounded-full mx-auto mt-2" style={{ background: `${tpl.color}25` }} />
                    <div className="w-12 h-1 rounded-full mx-auto mt-1.5" style={{ background: `${tpl.color}20` }} />
                  </div>
                </div>
                <h4 className="text-[14px] font-semibold text-white mb-1">{tpl.name}</h4>
                <p className="text-[12px] text-[var(--color-text-muted)] leading-relaxed">{tpl.desc}</p>
                <div className="flex items-center gap-2 mt-4">
                  <button className="btn-secondary flex-1 flex items-center justify-center gap-1.5 text-[12px] py-1.5">
                    <Eye size={13} /> Preview
                  </button>
                  <button
                    onClick={() => setShowRestriction(true)}
                    className="btn-primary flex-1 flex items-center justify-center gap-1.5 text-[12px] py-1.5"
                  >
                    <Send size={13} /> Use
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'AI Writer' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Send size={16} className="text-[#7C3AED]" />
                AI Email Writer
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Subject / Topic</label>
                  <input
                    type="text"
                    value={aiSubject}
                    onChange={e => setAiSubject(e.target.value)}
                    placeholder="e.g. Admissions open for 2026-27 session"
                    className="input-glass w-full text-[13px]"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Tone</label>
                  <div className="grid grid-cols-3 gap-2">
                    {aiTones.map(tone => (
                      <button
                        key={tone}
                        onClick={() => setAiTone(tone)}
                        className={`px-3 py-2 rounded-lg text-[12px] font-medium transition-all border ${
                          aiTone === tone
                            ? 'border-[#7C3AED]/40 bg-[#7C3AED]/10 text-white'
                            : 'border-white/[0.06] bg-white/[0.02] text-[var(--color-text-muted)] hover:bg-white/[0.05]'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={!aiSubject.trim() || aiGenerating}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-[13px] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {aiGenerating ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Generate Email
                    </>
                  )}
                </button>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <FileText size={16} className="text-[#22C55E]" />
                Generated Preview
              </h3>
              {aiGenerated ? (
                <div className="space-y-4">
                  <div className="glass-card-static p-4 rounded-lg">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold mb-2">Subject Line</div>
                    <p className="text-[14px] text-white font-semibold">Your Journey to Excellence Begins — Admissions 2026-27 Now Open!</p>
                  </div>
                  <div className="glass-card-static p-4 rounded-lg">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold mb-2">Email Body</div>
                    <div className="text-[13px] text-[var(--color-text-secondary)] leading-relaxed space-y-3">
                      <p>Dear Parent,</p>
                      <p>
                        We are delighted to announce that admissions for the <strong className="text-white">2026-27 academic session</strong> are now open at Education Gateway. Our institution continues to set benchmarks in holistic education, combining academic excellence with cutting-edge technology.
                      </p>
                      <p>
                        <strong className="text-white">Why Choose Us?</strong><br />
                        • 98.5% board examination pass rate<br />
                        • State-of-the-art STEM and robotics labs<br />
                        • Award-winning faculty with 15+ years avg. experience<br />
                        • 100% placement assistance for senior students
                      </p>
                      <p>
                        Early bird registrations receive a <span className="text-[#22C55E] font-semibold">15% tuition discount</span>. Seats are limited — secure your child&apos;s future today.
                      </p>
                      <p>Warm regards,<br /><strong className="text-white">The Admissions Team</strong></p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-secondary flex-1 flex items-center justify-center gap-2 text-[13px]">
                      <FileText size={14} /> Copy
                    </button>
                    <button
                      onClick={() => setShowRestriction(true)}
                      className="btn-primary flex-1 flex items-center justify-center gap-2 text-[13px]"
                    >
                      <Send size={14} /> Send Campaign
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mb-4">
                    <Send size={24} className="text-[#7C3AED]" />
                  </div>
                  <p className="text-[13px] text-[var(--color-text-muted)]">Enter a subject and click Generate to create an AI-powered email</p>
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Automation' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Email Automation Workflows</h3>
              <p className="text-[12px] text-[var(--color-text-muted)] mt-1">Automated email sequences triggered by subscriber actions</p>
            </div>
            <button
              onClick={() => setShowRestriction(true)}
              className="btn-primary flex items-center gap-2 text-[13px]"
            >
              <Plus size={15} /> New Workflow
            </button>
          </div>
          <div className="space-y-3">
            {emailAutomations.map((auto, i) => (
              <GlassCard key={auto.id} className="animate-fadeIn" style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'both' }}>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: auto.status === 'Active' ? 'rgba(34,197,94,0.1)' : 'rgba(148,163,184,0.1)' }}>
                    <Clock size={18} style={{ color: auto.status === 'Active' ? '#22C55E' : '#94A3B8' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[14px] font-semibold text-white">{auto.name}</span>
                      <StatusBadge status={auto.status} />
                    </div>
                    <div className="flex items-center gap-4 mt-1.5 flex-wrap">
                      <span className="text-[12px] text-[var(--color-text-muted)] flex items-center gap-1">
                        <AlertTriangle size={11} /> Trigger: <span className="text-[var(--color-text-secondary)]">{auto.trigger}</span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-muted)]">
                        Sent: <span className="text-white font-medium">{formatNumber(auto.sent)}</span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-muted)]">
                        Open: <span className="text-[#22C55E] font-medium">{auto.openRate}%</span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-muted)]">
                        Click: <span className="text-[#7C3AED] font-medium">{auto.clickRate}%</span>
                      </span>
                      <span className="text-[12px] text-[var(--color-text-muted)]">
                        Conversions: <span className="text-[#2563EB] font-medium">{formatNumber(auto.conversions)}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setShowRestriction(true)}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-white/[0.05] text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.08] transition-all flex items-center gap-1"
                    >
                      <Pause size={12} /> Pause
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
