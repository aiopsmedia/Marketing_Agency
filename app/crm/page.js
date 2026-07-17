'use client';
import { useState, useEffect, useMemo } from 'react';
import { Phone, Mail, MessageCircle, Calendar, FileText, User, Clock, Plus, Filter, Search, ChevronRight, MoreHorizontal, Target, TrendingUp } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import StatusDot from '../../components/StatusDot';
import { initData } from '../../lib/store';
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils';

const STAGES = ['New Lead', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

const STAGE_COLORS = {
  'New Lead': '#3B82F6',
  'Contacted': '#F59E0B',
  'Qualified': '#22C55E',
  'Proposal': '#7C3AED',
  'Negotiation': '#EC4899',
  'Won': '#10B981',
  'Lost': '#EF4444',
};

function scoreColor(score) {
  if (score > 70) return '#22C55E';
  if (score >= 40) return '#F59E0B';
  return '#EF4444';
}

function timeAgo(d) {
  if (!d) return '';
  const seconds = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return formatDate(d);
}

function LeadCard({ lead, onClick }) {
  return (
    <div
      onClick={() => onClick(lead)}
      className="group rounded-xl bg-white/[0.04] border border-white/[0.06] p-3.5 cursor-pointer transition-all duration-200 hover:bg-white/[0.07] hover:border-white/[0.12] hover:shadow-[0_4px_24px_rgba(0,0,0,0.25)] hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-white truncate leading-tight">{lead.name}</p>
          <p className="text-[11px] text-[var(--color-text-muted)] truncate mt-0.5">{lead.institution}</p>
        </div>
        <span
          className="text-[10px] font-bold px-1.5 py-0.5 rounded-md ml-2 flex-shrink-0"
          style={{ background: `${scoreColor(lead.score)}18`, color: scoreColor(lead.score) }}
        >
          {lead.score}
        </span>
      </div>

      <div className="flex items-center gap-1.5 mb-3">
        <span className="text-[10px] text-[var(--color-text-muted)] px-1.5 py-0.5 rounded-md bg-white/[0.04]">{lead.city}</span>
        <span className="text-[10px] text-[var(--color-text-muted)] px-1.5 py-0.5 rounded-md bg-white/[0.04]">{lead.source}</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {lead.calls > 0 && (
            <div className="flex items-center gap-1" title={`${lead.calls} calls`}>
              <Phone size={10} className="text-[var(--color-text-muted)]" />
              <span className="text-[10px] text-[var(--color-text-muted)]">{lead.calls}</span>
            </div>
          )}
          {lead.emails > 0 && (
            <div className="flex items-center gap-1" title={`${lead.emails} emails`}>
              <Mail size={10} className="text-[var(--color-text-muted)]" />
              <span className="text-[10px] text-[var(--color-text-muted)]">{lead.emails}</span>
            </div>
          )}
          {lead.whatsapp > 0 && (
            <div className="flex items-center gap-1" title={`${lead.whatsapp} WhatsApp`}>
              <MessageCircle size={10} className="text-[var(--color-text-muted)]" />
              <span className="text-[10px] text-[var(--color-text-muted)]">{lead.whatsapp}</span>
            </div>
          )}
          {lead.meetings > 0 && (
            <div className="flex items-center gap-1" title={`${lead.meetings} meetings`}>
              <Calendar size={10} className="text-[var(--color-text-muted)]" />
              <span className="text-[10px] text-[var(--color-text-muted)]">{lead.meetings}</span>
            </div>
          )}
        </div>
        <span className="text-[10px] font-semibold text-[var(--color-text-secondary)]">{formatCurrency(lead.value)}</span>
      </div>

      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/[0.04]">
        <div className="flex items-center gap-1.5 min-w-0">
          <div className="w-5 h-5 rounded-full bg-white/[0.08] flex items-center justify-center flex-shrink-0">
            <User size={9} className="text-[var(--color-text-muted)]" />
          </div>
          <span className="text-[10px] text-[var(--color-text-muted)] truncate">{lead.assignedTo?.split(' ')[0]}</span>
        </div>
        <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
          <Clock size={9} />
          <span className="text-[10px]">{timeAgo(lead.lastActivity)}</span>
        </div>
      </div>
    </div>
  );
}

function LeadDetail({ lead, onClose }) {
  if (!lead) return null;

  const allActivities = [
    { icon: Phone, label: 'Calls', count: lead.calls, color: '#3B82F6' },
    { icon: Mail, label: 'Emails', count: lead.emails, color: '#22C55E' },
    { icon: MessageCircle, label: 'WhatsApp', count: lead.whatsapp, color: '#25D366' },
    { icon: Calendar, label: 'Meetings', count: lead.meetings, color: '#7C3AED' },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fadeIn" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-[480px] bg-[#0D1220]/95 backdrop-blur-2xl border-l border-white/[0.06] z-50 overflow-y-auto animate-slideInRight">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Lead Details</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center transition-colors text-[var(--color-text-muted)] hover:text-white"
            >
              <span className="text-lg leading-none">&times;</span>
            </button>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-5 mb-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${STAGE_COLORS[lead.stage]}20` }}>
                <User size={20} style={{ color: STAGE_COLORS[lead.stage] }} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-bold text-white">{lead.name}</h3>
                <p className="text-[12px] text-[var(--color-text-muted)] mt-0.5">{lead.institution}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: `${STAGE_COLORS[lead.stage]}20`, color: STAGE_COLORS[lead.stage] }}
                  >
                    {lead.stage}
                  </span>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${scoreColor(lead.score)}18`, color: scoreColor(lead.score) }}
                  >
                    Score: {lead.score}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3.5 text-center">
              <p className="text-[11px] text-[var(--color-text-muted)] mb-1">Deal Value</p>
              <p className="text-[16px] font-bold text-white">{formatCurrency(lead.value)}</p>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3.5 text-center">
              <p className="text-[11px] text-[var(--color-text-muted)] mb-1">Lead Score</p>
              <p className="text-[16px] font-bold" style={{ color: scoreColor(lead.score) }}>{lead.score}/100</p>
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 mb-4">
            <h4 className="text-[12px] font-semibold text-white mb-3">Activity Overview</h4>
            <div className="grid grid-cols-4 gap-2">
              {allActivities.map(a => (
                <div key={a.label} className="text-center rounded-lg bg-white/[0.03] p-3">
                  <div className="w-8 h-8 rounded-lg mx-auto mb-2 flex items-center justify-center" style={{ background: `${a.color}15` }}>
                    <a.icon size={14} style={{ color: a.color }} />
                  </div>
                  <p className="text-[14px] font-bold text-white">{a.count}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{a.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 mb-4">
            <h4 className="text-[12px] font-semibold text-white mb-3">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center"><Phone size={13} className="text-[var(--color-text-muted)]" /></div>
                <div><p className="text-[10px] text-[var(--color-text-muted)]">Phone</p><p className="text-[12px] text-white">{lead.phone}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center"><Mail size={13} className="text-[var(--color-text-muted)]" /></div>
                <div><p className="text-[10px] text-[var(--color-text-muted)]">Email</p><p className="text-[12px] text-white break-all">{lead.email}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center"><Target size={13} className="text-[var(--color-text-muted)]" /></div>
                <div><p className="text-[10px] text-[var(--color-text-muted)]">Location</p><p className="text-[12px] text-white">{lead.city}, {lead.state}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center"><TrendingUp size={13} className="text-[var(--color-text-muted)]" /></div>
                <div><p className="text-[10px] text-[var(--color-text-muted)]">Source</p><p className="text-[12px] text-white">{lead.source}</p></div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 mb-4">
            <h4 className="text-[12px] font-semibold text-white mb-3">Assignment</h4>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center"><User size={13} className="text-[var(--color-text-muted)]" /></div>
              <div><p className="text-[12px] text-white">{lead.assignedTo}</p><p className="text-[10px] text-[var(--color-text-muted)]">Assigned</p></div>
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 mb-4">
            <h4 className="text-[12px] font-semibold text-white mb-3">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {lead.tags?.map(tag => (
                <span key={tag} className="text-[10px] px-2.5 py-1 rounded-lg bg-white/[0.06] text-[var(--color-text-secondary)] font-medium">{tag}</span>
              ))}
            </div>
          </div>

          {lead.notes && (
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4 mb-4">
              <h4 className="text-[12px] font-semibold text-white mb-2">Notes</h4>
              <p className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">{lead.notes}</p>
            </div>
          )}

          <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4">
            <h4 className="text-[12px] font-semibold text-white mb-2">Timeline</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex justify-between"><span className="text-[var(--color-text-muted)]">Created</span><span className="text-white">{formatDate(lead.createdAt)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--color-text-muted)]">Last Activity</span><span className="text-white">{formatDate(lead.lastActivity)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function CRMPage() {
  const [data, setData] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSource, setFilterSource] = useState('All');
  const [selectedLead, setSelectedLead] = useState(null);
  const [activeStage, setActiveStage] = useState('All');

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const filteredLeads = useMemo(() => {
    if (!data) return [];
    let leads = data.leads;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      leads = leads.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.institution.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    }
    if (filterSource !== 'All') {
      leads = leads.filter(l => l.source === filterSource);
    }
    return leads;
  }, [data, searchQuery, filterSource]);

  const leadsByStage = useMemo(() => {
    const map = {};
    STAGES.forEach(s => { map[s] = []; });
    filteredLeads.forEach(l => {
      if (map[l.stage]) map[l.stage].push(l);
    });
    return map;
  }, [filteredLeads]);

  const sources = useMemo(() => {
    if (!data) return ['All'];
    const s = [...new Set(data.leads.map(l => l.source))].sort();
    return ['All', ...s];
  }, [data]);

  const pipelineStats = useMemo(() => {
    if (!data) return { totalValue: 0, inProgress: 0, winRate: 0, avgDeal: 0 };
    const leads = filteredLeads;
    const totalValue = leads.reduce((s, l) => s + l.value, 0);
    const wonLeads = leads.filter(l => l.stage === 'Won');
    const closedLeads = leads.filter(l => l.stage === 'Won' || l.stage === 'Lost');
    const winRate = closedLeads.length > 0 ? Math.round((wonLeads.length / closedLeads.length) * 100) : 0;
    const inProgress = leads.filter(l => !['Won', 'Lost'].includes(l.stage)).length;
    const avgDeal = closedLeads.length > 0 ? Math.round(totalValue / closedLeads.length) : 0;
    return { totalValue, inProgress, winRate, avgDeal };
  }, [filteredLeads, data]);

  const teamMap = useMemo(() => {
    if (!data) return {};
    const m = {};
    data.team.forEach(t => { m[t.name] = t; });
    return m;
  }, [data]);

  if (!data) return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="skeleton h-8 w-48" /><div className="skeleton h-8 w-32" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="glass-card-static p-6"><div className="skeleton h-4 w-24 mb-3" /><div className="skeleton h-8 w-32" /></div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-3">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="glass-card-static p-4 h-96"><div className="skeleton h-4 w-20 mb-4" /><div className="skeleton h-20 w-full mb-2" /><div className="skeleton h-20 w-full mb-2" /><div className="skeleton h-20 w-full" /></div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-slideInRight { animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .crm-scroll::-webkit-scrollbar { height: 4px; width: 4px; }
        .crm-scroll::-webkit-scrollbar-track { background: transparent; }
        .crm-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }
        .crm-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.15); }
      `}</style>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">CRM Pipeline</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Manage leads and track deal progression</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/[0.08] text-[var(--color-text-secondary)] text-[12px] font-medium hover:bg-white/[0.1] transition-colors">
            <Filter size={14} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-[12px] font-semibold hover:bg-[#1D4ED8] transition-colors shadow-[0_4px_16px_rgba(37,99,235,0.3)]">
            <Plus size={14} />
            <span>New Lead</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <GlassCard className="!p-4" hover={false}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center"><Target size={18} className="text-[#2563EB]" /></div>
            <div><p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Total Value</p><p className="text-[16px] font-bold text-white">{formatCurrency(pipelineStats.totalValue)}</p></div>
          </div>
        </GlassCard>
        <GlassCard className="!p-4" hover={false}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center"><TrendingUp size={18} className="text-[#7C3AED]" /></div>
            <div><p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">In Progress</p><p className="text-[16px] font-bold text-white">{pipelineStats.inProgress}</p></div>
          </div>
        </GlassCard>
        <GlassCard className="!p-4" hover={false}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center"><TrendingUp size={18} className="text-[#22C55E]" /></div>
            <div><p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Win Rate</p><p className="text-[16px] font-bold text-white">{pipelineStats.winRate}%</p></div>
          </div>
        </GlassCard>
        <GlassCard className="!p-4" hover={false}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center"><Target size={18} className="text-[#F59E0B]" /></div>
            <div><p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Avg Deal Size</p><p className="text-[16px] font-bold text-white">{formatCurrency(pipelineStats.avgDeal)}</p></div>
          </div>
        </GlassCard>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search leads, institutions, cities..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-[12px] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[#2563EB]/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
        <select
          value={filterSource}
          onChange={e => setFilterSource(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[var(--color-text-secondary)] text-[12px] focus:outline-none focus:border-[#2563EB]/50 appearance-none cursor-pointer"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: '32px' }}
        >
          {sources.map(s => <option key={s} value={s}>{s === 'All' ? 'All Sources' : s}</option>)}
        </select>
        <div className="text-[11px] text-[var(--color-text-muted)] flex-shrink-0">
          {filteredLeads.length} leads
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 crm-scroll">
        {STAGES.map(s => (
          <button
            key={s}
            onClick={() => setActiveStage(activeStage === s ? 'All' : s)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all ${
              activeStage === s
                ? 'text-white border'
                : 'text-[var(--color-text-muted)] bg-white/[0.03] border border-transparent hover:bg-white/[0.06]'
            }`}
            style={activeStage === s ? { background: `${STAGE_COLORS[s]}18`, borderColor: `${STAGE_COLORS[s]}40`, color: STAGE_COLORS[s] } : {}}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: STAGE_COLORS[s] }} />
            {s}
            <span className="opacity-60">({(leadsByStage[s] || []).length})</span>
          </button>
        ))}
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 crm-scroll">
        {(activeStage === 'All' ? STAGES : [activeStage]).map(stage => {
          const stageLeads = leadsByStage[stage] || [];
          const stageValue = stageLeads.reduce((s, l) => s + l.value, 0);

          return (
            <div key={stage} className="flex-shrink-0 w-[280px] flex flex-col">
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 mb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: STAGE_COLORS[stage] }} />
                    <span className="text-[12px] font-semibold text-white">{stage}</span>
                  </div>
                  <span className="text-[11px] font-medium text-[var(--color-text-muted)]">{stageLeads.length}</span>
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[11px] text-[var(--color-text-muted)]">{formatCurrency(stageValue)}</span>
                  <button className="w-5 h-5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center transition-colors">
                    <MoreHorizontal size={11} className="text-[var(--color-text-muted)]" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto max-h-[calc(100vh-380px)] crm-scroll pr-1">
                {stageLeads.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/[0.06] p-6 text-center">
                    <p className="text-[11px] text-[var(--color-text-muted)]">No leads</p>
                  </div>
                ) : (
                  stageLeads.map(lead => (
                    <LeadCard key={lead.id} lead={lead} onClick={setSelectedLead} />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedLead && (
        <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}
    </div>
  );
}
