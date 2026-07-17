'use client';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Filter, Download, UserPlus, Phone, Mail, MessageCircle, ExternalLink, ChevronDown, X, Eye, Users, TrendingUp, Award, IndianRupee, Target, Calendar, Clock, Tag, FileText, Hash, Building2, MapPin } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils';

const PAGE_SIZE = 20;

const SOURCES = ['All', 'Meta Ads', 'Google Ads', 'Organic Search', 'Website', 'WhatsApp', 'Referral', 'LinkedIn', 'Instagram', 'Facebook', 'YouTube', 'Email Campaign', 'Landing Page', 'Cold Call', 'Event', 'Webinar'];
const STATUSES = ['All', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost', 'Follow Up', 'Nurturing', 'Unqualified'];
const CITIES = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Bhopal', 'Indore', 'Nagpur', 'Surat', 'Patna', 'Chandigarh'];

const STATUS_COLORS = {
  'New': { bg: 'rgba(34,197,94,0.12)', text: '#22C55E', dot: 'active' },
  'Contacted': { bg: 'rgba(37,99,235,0.12)', text: '#3B82F6', dot: 'completed' },
  'Qualified': { bg: 'rgba(34,197,94,0.12)', text: '#22C55E', dot: 'active' },
  'Proposal Sent': { bg: 'rgba(124,58,237,0.12)', text: '#8B5CF6', dot: 'pending' },
  'Negotiation': { bg: 'rgba(245,158,11,0.12)', text: '#F59E0B', dot: 'pending' },
  'Closed Won': { bg: 'rgba(34,197,94,0.15)', text: '#22C55E', dot: 'completed' },
  'Closed Lost': { bg: 'rgba(239,68,68,0.12)', text: '#EF4444', dot: 'failed' },
  'Follow Up': { bg: 'rgba(245,158,11,0.12)', text: '#F59E0B', dot: 'pending' },
  'Nurturing': { bg: 'rgba(37,99,235,0.12)', text: '#60A5FA', dot: 'completed' },
  'Unqualified': { bg: 'rgba(100,116,139,0.15)', text: '#94A3B8', dot: 'paused' },
};

function getScoreColor(score) {
  if (score >= 80) return '#22C55E';
  if (score >= 60) return '#3B82F6';
  if (score >= 40) return '#F59E0B';
  return '#EF4444';
}

function getScoreLabel(score) {
  if (score >= 80) return 'Hot';
  if (score >= 60) return 'Warm';
  if (score >= 40) return 'Cool';
  return 'Cold';
}

export default function LeadsPage() {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [scoreRange, setScoreRange] = useState('All');
  const [page, setPage] = useState(0);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [sortCol, setSortCol] = useState('lastActivity');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const filteredLeads = useMemo(() => {
    if (!data) return [];
    let result = [...data.leads];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.institution.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.state.toLowerCase().includes(q) ||
        l.source.toLowerCase().includes(q) ||
        l.status.toLowerCase().includes(q) ||
        l.assignedTo.toLowerCase().includes(q) ||
        (l.tags && l.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    if (sourceFilter !== 'All') result = result.filter(l => l.source === sourceFilter);
    if (statusFilter !== 'All') result = result.filter(l => l.status === statusFilter);
    if (cityFilter !== 'All') result = result.filter(l => l.city === cityFilter);

    if (scoreRange !== 'All') {
      if (scoreRange === '80-100') result = result.filter(l => l.score >= 80);
      else if (scoreRange === '60-79') result = result.filter(l => l.score >= 60 && l.score < 80);
      else if (scoreRange === '40-59') result = result.filter(l => l.score >= 40 && l.score < 60);
      else if (scoreRange === '0-39') result = result.filter(l => l.score < 40);
    }

    if (sortCol) {
      result.sort((a, b) => {
        let va = a[sortCol], vb = b[sortCol];
        if (sortCol === 'lastActivity' || sortCol === 'createdAt') {
          va = new Date(va).getTime();
          vb = new Date(vb).getTime();
        }
        const cmp = typeof va === 'number' ? va - vb : String(va || '').localeCompare(String(vb || ''));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }

    return result;
  }, [data, search, sourceFilter, statusFilter, cityFilter, scoreRange, sortCol, sortDir]);

  const totalPages = Math.ceil(filteredLeads.length / PAGE_SIZE);
  const pagedLeads = useMemo(() => {
    return filteredLeads.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  }, [filteredLeads, page]);

  useEffect(() => { setPage(0); }, [search, sourceFilter, statusFilter, cityFilter, scoreRange]);

  const handleSort = useCallback((col) => {
    setSortCol(prev => {
      if (prev === col) {
        setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        return col;
      }
      setSortDir('asc');
      return col;
    });
  }, []);

  const clearFilters = () => {
    setSearch('');
    setSourceFilter('All');
    setStatusFilter('All');
    setCityFilter('All');
    setScoreRange('All');
  };

  const hasActiveFilters = search || sourceFilter !== 'All' || statusFilter !== 'All' || cityFilter !== 'All' || scoreRange !== 'All';

  const kpis = useMemo(() => {
    if (!data) return { total: 0, newLeads: 0, qualified: 0, avgScore: 0, totalValue: 0, conversionRate: 0 };
    const leads = data.leads;
    const total = leads.length;
    const newLeads = leads.filter(l => l.status === 'New').length;
    const qualified = leads.filter(l => l.status === 'Qualified' || l.status === 'Proposal Sent' || l.status === 'Negotiation').length;
    const avgScore = total > 0 ? Math.round(leads.reduce((s, l) => s + l.score, 0) / total) : 0;
    const totalValue = leads.reduce((s, l) => s + l.value, 0);
    const wonCount = leads.filter(l => l.status === 'Closed Won').length;
    const conversionRate = total > 0 ? ((wonCount / total) * 100).toFixed(1) : 0;
    return { total, newLeads, qualified, avgScore, totalValue, conversionRate };
  }, [data]);

  const sourceCounts = useMemo(() => {
    if (!data) return {};
    const counts = {};
    data.leads.forEach(l => { counts[l.source] = (counts[l.source] || 0) + 1; });
    return counts;
  }, [data]);

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div><div className="skeleton h-8 w-48 mb-2" /><div className="skeleton h-4 w-72" /></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-card-static p-5"><div className="skeleton h-4 w-24 mb-3" /><div className="skeleton h-8 w-32 mb-3" /><div className="skeleton h-3 w-20" /></div>
          ))}
        </div>
        <div className="glass-card-static p-6"><div className="skeleton h-10 w-full mb-4" /><div className="skeleton h-96 w-full" /></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Leads</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Manage and track all education leads across channels</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowExportModal(true)} className="btn-secondary text-sm">
            <Download size={15} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <KPICard title="Total Leads" value={kpis.total} change={18} icon={Users} color="#2563EB" delay={0} />
        <KPICard title="New Leads" value={kpis.newLeads} change={24} icon={UserPlus} color="#22C55E" delay={50} />
        <KPICard title="Qualified" value={kpis.qualified} change={12} icon={Award} color="#7C3AED" delay={100} />
        <KPICard title="Avg Score" value={kpis.avgScore} change={5} icon={TrendingUp} color="#F59E0B" delay={150} />
        <KPICard title="Total Value" value={formatCurrency(kpis.totalValue)} change={21} icon={IndianRupee} color="#22C55E" delay={200} />
        <KPICard title="Conversion" value={`${kpis.conversionRate}%`} change={3} icon={Target} color="#3B82F6" delay={250} />
      </div>

      <GlassCard hover={false} padding={false}>
        <div className="p-4 border-b border-white/[0.06]">
          <div className="flex flex-wrap gap-2 mb-3">
            {SOURCES.filter(s => s === 'All' || (sourceCounts[s] && sourceCounts[s] > 0)).slice(0, 12).map(src => (
              <button
                key={src}
                onClick={() => setSourceFilter(src)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sourceFilter === src
                    ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20'
                    : 'bg-white/[0.04] text-[var(--color-text-muted)] hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {src}
                {src !== 'All' && sourceCounts[src] && (
                  <span className={`ml-1.5 text-[10px] ${sourceFilter === src ? 'text-white/70' : 'text-[var(--color-text-muted)]'}`}>
                    {sourceCounts[src]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-b border-white/[0.06]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search leads by name, email, phone, institution, city..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-glass pl-9 text-sm"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white">
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-glass text-sm pr-8 min-w-[130px]">
                  {STATUSES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>)}
                </select>
              </div>
              <div className="relative">
                <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className="input-glass text-sm pr-8 min-w-[120px]">
                  {CITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
                </select>
              </div>
              <div className="relative">
                <select value={scoreRange} onChange={e => setScoreRange(e.target.value)} className="input-glass text-sm pr-8 min-w-[120px]">
                  <option value="All">All Scores</option>
                  <option value="80-100">Hot (80-100)</option>
                  <option value="60-79">Warm (60-79)</option>
                  <option value="40-59">Cool (40-59)</option>
                  <option value="0-39">Cold (0-39)</option>
                </select>
              </div>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-all">
                  <X size={13} />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="px-4 py-3 flex items-center justify-between border-b border-white/[0.06]">
          <p className="text-[12px] text-[var(--color-text-muted)]">
            Showing <span className="text-white font-medium">{filteredLeads.length.toLocaleString()}</span> leads
            {hasActiveFilters && <span className="text-[var(--color-primary)]"> (filtered)</span>}
          </p>
          <p className="text-[12px] text-[var(--color-text-muted)]">
            Page <span className="text-white font-medium">{page + 1}</span> of <span className="text-white font-medium">{totalPages || 1}</span>
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {[
                  { key: 'name', label: 'Name' },
                  { key: 'email', label: 'Email' },
                  { key: 'phone', label: 'Phone' },
                  { key: 'institution', label: 'Institution' },
                  { key: 'city', label: 'City' },
                  { key: 'source', label: 'Source' },
                  { key: 'status', label: 'Status' },
                  { key: 'score', label: 'Score' },
                  { key: 'value', label: 'Value' },
                  { key: 'lastActivity', label: 'Last Activity' },
                  { key: '_actions', label: 'Actions' },
                ].map(col => (
                  <th
                    key={col.key}
                    className={`text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3 whitespace-nowrap ${col.key !== '_actions' ? 'cursor-pointer hover:text-white transition-colors' : ''}`}
                    onClick={col.key !== '_actions' ? () => handleSort(col.key) : undefined}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {sortCol === col.key && (
                        <ChevronDown size={12} className={`transition-transform ${sortDir === 'asc' ? '-rotate-90' : 'rotate-0'}`} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedLeads.map((lead) => {
                const sc = STATUS_COLORS[lead.status] || STATUS_COLORS['New'];
                const scoreCol = getScoreColor(lead.score);
                return (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="border-b border-white/[0.03] hover:bg-white/[0.04] transition-all cursor-pointer group"
                  >
                    <td className="px-4 py-3">
                      <span className="text-[13px] text-white font-medium group-hover:text-[var(--color-primary-light)] transition-colors">{lead.name}</span>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)] max-w-[180px] truncate">{lead.email}</td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)] whitespace-nowrap">{lead.phone}</td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)] max-w-[160px] truncate">{lead.institution}</td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)] whitespace-nowrap">{lead.city}</td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] px-2 py-1 rounded-md bg-white/[0.04] text-[var(--color-text-secondary)] whitespace-nowrap">{lead.source}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: sc.bg, color: sc.text }}>
                        <span className={`status-dot ${sc.dot}`} style={{ width: 6, height: 6 }} />
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 min-w-[90px]">
                        <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${lead.score}%`, background: scoreCol }} />
                        </div>
                        <span className="text-[11px] font-semibold min-w-[24px] text-right" style={{ color: scoreCol }}>{lead.score}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)] whitespace-nowrap font-medium">{formatCurrency(lead.value)}</td>
                    <td className="px-4 py-3 text-[11px] text-[var(--color-text-muted)] whitespace-nowrap">{formatDate(lead.lastActivity)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={e => { e.stopPropagation(); setSelectedLead(lead); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-all" title="View Details">
                          <Eye size={13} />
                        </button>
                        <button onClick={e => { e.stopPropagation(); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/10 transition-all" title="Call">
                          <Phone size={13} />
                        </button>
                        <button onClick={e => { e.stopPropagation(); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition-all" title="Email">
                          <Mail size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {pagedLeads.length === 0 && (
                <tr>
                  <td colSpan={11} className="px-4 py-16 text-center">
                    <Users size={40} className="mx-auto text-[var(--color-text-muted)] opacity-40 mb-3" />
                    <p className="text-[var(--color-text-muted)] text-sm">No leads found matching your filters</p>
                    <button onClick={clearFilters} className="mt-3 text-[var(--color-primary)] text-xs hover:underline">Clear all filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
          <p className="text-[12px] text-[var(--color-text-muted)]">
            Showing {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, filteredLeads.length)} of {filteredLeads.length.toLocaleString()}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(0)}
              disabled={page === 0}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs"
            >
              &laquo;
            </button>
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs"
            >
              &lsaquo;
            </button>
            {(() => {
              const pages = [];
              let start = Math.max(0, page - 2);
              let end = Math.min(totalPages, start + 5);
              if (end - start < 5) start = Math.max(0, end - 5);
              for (let i = start; i < end; i++) {
                pages.push(
                  <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
                      i === page ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              }
              return pages;
            })()}
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs"
            >
              &rsaquo;
            </button>
            <button
              onClick={() => setPage(totalPages - 1)}
              disabled={page >= totalPages - 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs"
            >
              &raquo;
            </button>
          </div>
        </div>
      </GlassCard>

      <Modal open={!!selectedLead} onClose={() => setSelectedLead(null)} title="Lead Details" maxWidth="max-w-3xl">
        {selectedLead && <LeadDetailModal lead={selectedLead} />}
      </Modal>

      <AdminRestrictionModal open={showExportModal} onClose={() => setShowExportModal(false)} />
    </div>
  );
}

function LeadDetailModal({ lead }) {
  const sc = STATUS_COLORS[lead.status] || STATUS_COLORS['New'];
  const scoreCol = getScoreColor(lead.score);
  const scoreLabel = getScoreLabel(lead.score);

  const timeline = useMemo(() => {
    const events = [];
    for (let i = 0; i < (lead.calls || 0) && i < 5; i++) {
      events.push({ type: 'call', icon: Phone, color: '#22C55E', label: 'Phone call', time: `${Math.floor(Math.random() * 28) + 1} days ago`, detail: `Duration: ${Math.floor(Math.random() * 30) + 2} min` });
    }
    for (let i = 0; i < (lead.emails || 0) && i < 5; i++) {
      events.push({ type: 'email', icon: Mail, color: '#3B82F6', label: 'Email sent', time: `${Math.floor(Math.random() * 28) + 1} days ago`, detail: pickEmailSubj() });
    }
    for (let i = 0; i < (lead.whatsapp || 0) && i < 3; i++) {
      events.push({ type: 'whatsapp', icon: MessageCircle, color: '#22C55E', label: 'WhatsApp message', time: `${Math.floor(Math.random() * 14) + 1} days ago`, detail: 'Conversation updated' });
    }
    for (let i = 0; i < (lead.meetings || 0) && i < 3; i++) {
      events.push({ type: 'meeting', icon: Calendar, color: '#7C3AED', label: 'Meeting', time: `${Math.floor(Math.random() * 30) + 1} days ago`, detail: pickMeetingNote() });
    }
    events.sort(() => Math.random() - 0.5);
    return events.slice(0, 10);
  }, [lead]);

  const totalInteractions = (lead.calls || 0) + (lead.emails || 0) + (lead.whatsapp || 0) + (lead.meetings || 0);

  return (
    <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1 -mr-1">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0" style={{ background: `linear-gradient(135deg, ${sc.text}40, ${sc.text}15)`, border: `1px solid ${sc.text}30` }}>
          {lead.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white">{lead.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ background: sc.bg, color: sc.text }}>
              <span className={`status-dot ${sc.dot}`} style={{ width: 6, height: 6 }} />
              {lead.status}
            </span>
            <span className="text-[11px] px-2 py-1 rounded-md font-semibold" style={{ background: `${scoreCol}15`, color: scoreCol }}>
              Score: {lead.score}/100 ({scoreLabel})
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          <DetailRow icon={Mail} label="Email" value={lead.email} />
          <DetailRow icon={Phone} label="Phone" value={lead.phone} />
          <DetailRow icon={Building2} label="Institution" value={lead.institution} />
          <DetailRow icon={MapPin} label="Location" value={`${lead.city}, ${lead.state}`} />
        </div>
        <div className="space-y-2">
          <DetailRow icon={Target} label="Source" value={lead.source} />
          <DetailRow icon={IndianRupee} label="Value" value={formatCurrency(lead.value)} />
          <DetailRow icon={Users} label="Assigned To" value={lead.assignedTo} />
          <DetailRow icon={Calendar} label="Created" value={formatDate(lead.createdAt)} />
        </div>
      </div>

      {lead.tags && lead.tags.length > 0 && (
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Tags</h4>
          <div className="flex flex-wrap gap-1.5">
            {lead.tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] text-[var(--color-text-secondary)] border border-white/[0.06]">
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {lead.notes && (
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-1.5 mb-1.5">
            <FileText size={12} className="text-[var(--color-text-muted)]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">Notes</span>
          </div>
          <p className="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">{lead.notes}</p>
        </div>
      )}

      <div>
        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Score Breakdown</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <ScoreMetric label="Engagement" value={Math.min(100, Math.floor(totalInteractions * 8))} color="#2563EB" />
          <ScoreMetric label="Recency" value={Math.max(10, 100 - Math.floor(Math.random() * 40))} color="#22C55E" />
          <ScoreMetric label="Fit Score" value={Math.floor(lead.score * 0.9 + Math.random() * 10)} color="#7C3AED" />
          <ScoreMetric label="Intent" value={Math.floor(lead.score * 0.8 + Math.random() * 20)} color="#F59E0B" />
        </div>
      </div>

      <div>
        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Activity Timeline</h4>
        <div className="space-y-0">
          {timeline.map((ev, i) => {
            const Icon = ev.icon;
            return (
              <div key={i} className="flex items-start gap-3 relative pb-4">
                {i < timeline.length - 1 && (
                  <div className="absolute left-[11px] top-6 w-px h-full bg-white/[0.06]" />
                )}
                <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 z-10" style={{ background: `${ev.color}15` }}>
                  <Icon size={11} style={{ color: ev.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-white">{ev.label}</span>
                    <span className="text-[10px] text-[var(--color-text-muted)] flex items-center gap-1">
                      <Clock size={9} />
                      {ev.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{ev.detail}</p>
                </div>
              </div>
            );
          })}
          {timeline.length === 0 && (
            <p className="text-[12px] text-[var(--color-text-muted)] py-4 text-center">No activity recorded yet</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/[0.06]">
        <MetricBox icon={Phone} label="Calls" value={lead.calls || 0} color="#22C55E" />
        <MetricBox icon={Mail} label="Emails" value={lead.emails || 0} color="#3B82F6" />
        <MetricBox icon={MessageCircle} label="WhatsApp" value={lead.whatsapp || 0} color="#22C55E" />
        <MetricBox icon={Calendar} label="Meetings" value={lead.meetings || 0} color="#7C3AED" />
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.02]">
      <Icon size={13} className="text-[var(--color-text-muted)] flex-shrink-0" />
      <div className="min-w-0">
        <span className="text-[10px] text-[var(--color-text-muted)] block">{label}</span>
        <span className="text-[12px] text-white font-medium truncate block">{value}</span>
      </div>
    </div>
  );
}

function ScoreMetric({ label, value, color }) {
  return (
    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] text-[var(--color-text-muted)]">{label}</span>
        <span className="text-[11px] font-bold" style={{ color }}>{Math.min(100, value)}</span>
      </div>
      <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, value)}%`, background: color }} />
      </div>
    </div>
  );
}

function MetricBox({ icon: Icon, label, value, color }) {
  return (
    <div className="text-center p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
      <Icon size={14} className="mx-auto mb-1" style={{ color }} />
      <p className="text-[13px] font-bold text-white">{value}</p>
      <p className="text-[9px] text-[var(--color-text-muted)] uppercase tracking-wider">{label}</p>
    </div>
  );
}

const emailSubjects = [
  'Welcome to Education Gateway',
  'Admission inquiry follow-up',
  'Thank you for your interest',
  'Campus visit confirmation',
  'Fee structure shared',
  'Brochure delivered',
  'Follow-up on previous conversation',
  'Event invitation sent',
  'Custom proposal shared',
  'Scholarship information',
];

const meetingNotes = [
  'Campus tour discussion',
  'Fee negotiation meeting',
  'Demo presentation scheduled',
  'Parent consultation',
  'Admission counseling session',
  'Partnership discussion',
  'Annual plan review',
];

function pickEmailSubj() {
  return emailSubjects[Math.floor(Math.random() * emailSubjects.length)];
}

function pickMeetingNote() {
  return meetingNotes[Math.floor(Math.random() * meetingNotes.length)];
}
