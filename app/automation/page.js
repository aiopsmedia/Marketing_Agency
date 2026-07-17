'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Zap, Play, Pause, Clock, Users, Mail, MessageCircle, Target,
  Plus, Settings, ArrowRight, CheckCircle, Activity, BarChart3, Filter,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import StatusDot from '../../components/StatusDot';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatNumber, formatDate } from '../../lib/utils';

const statusFilters = ['All', 'Active', 'Paused', 'Draft'];

const triggerIconMap = {
  'New Lead Captured': Target,
  'Form Submitted': Mail,
  'Before Event (3 days)': Clock,
  'Inactive 30 Days': Activity,
  'Landing Page Conversion': Target,
  'Admission Confirmed': CheckCircle,
  'Monthly Schedule': Clock,
  'After Event': Users,
  'New Blog Published': MessageCircle,
  'Activity Detected': Activity,
  'New Lead': Target,
  'Form Submission': Mail,
  'Schedule': Clock,
  'Event': Users,
};

const triggerColorMap = {
  'New Lead Captured': '#22C55E',
  'Form Submitted': '#2563EB',
  'Before Event (3 days)': '#F59E0B',
  'Inactive 30 Days': '#EF4444',
  'Landing Page Conversion': '#7C3AED',
  'Admission Confirmed': '#14B8A6',
  'Monthly Schedule': '#3B82F6',
  'After Event': '#EC4899',
  'New Blog Published': '#8B5CF6',
  'Activity Detected': '#F97316',
};

export default function AutomationPage() {
  const [data, setData] = useState(null);
  const [showRestriction, setShowRestriction] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [statuses, setStatuses] = useState({});

  useEffect(() => {
    const d = initData();
    setData(d);
    if (d?.automations) {
      const initial = {};
      d.automations.forEach(a => { initial[a.id] = a.status; });
      setStatuses(initial);
    }
  }, []);

  const automations = useMemo(() => {
    if (!data?.automations) return [];
    return data.automations.map(a => ({ ...a, status: statuses[a.id] || a.status }));
  }, [data, statuses]);

  const filtered = useMemo(() => {
    let result = automations;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a => a.name.toLowerCase().includes(q) || a.trigger.toLowerCase().includes(q));
    }
    if (activeFilter !== 'All') {
      result = result.filter(a => a.status === activeFilter);
    }
    return result;
  }, [automations, searchQuery, activeFilter]);

  const stats = useMemo(() => {
    const total = automations.length;
    const active = automations.filter(a => a.status === 'Active').length;
    const executions = automations.reduce((s, a) => s + a.executed, 0);
    const conversions = automations.reduce((s, a) => s + a.converted, 0);
    return { total, active, executions, conversions };
  }, [automations]);

  const toggleStatus = (id) => {
    setStatuses(prev => {
      const current = prev[id];
      const next = current === 'Active' ? 'Paused' : current === 'Paused' ? 'Active' : current;
      return { ...prev, [id]: next };
    });
  };

  if (!data) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="glass-card-static p-6">
          <div className="skeleton h-8 w-48 mb-4" />
          <div className="skeleton h-4 w-72" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-4 w-24 mb-3" />
              <div className="skeleton h-8 w-20 mb-2" />
              <div className="skeleton h-3 w-16" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-6 w-40 mb-4" />
              <div className="skeleton h-4 w-32 mb-3" />
              <div className="skeleton h-3 w-24" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <AdminRestrictionModal open={showRestriction} onClose={() => setShowRestriction(false)} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center">
              <Zap size={20} className="text-[#F59E0B]" />
            </span>
            Marketing Automation
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">AI-powered workflow automation for leads, emails & campaigns</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2 text-[13px]">
            <BarChart3 size={15} /> Reports
          </button>
          <button
            onClick={() => setShowRestriction(true)}
            className="btn-primary flex items-center gap-2 text-[13px]"
          >
            <Plus size={15} /> Create Automation
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Automations', value: stats.total, icon: Zap, color: '#F59E0B' },
          { label: 'Active', value: stats.active, icon: Activity, color: '#22C55E' },
          { label: 'Total Executions', value: stats.executions, icon: Play, color: '#2563EB' },
          { label: 'Conversions', value: stats.conversions, icon: Target, color: '#7C3AED' },
        ].map((s, i) => (
          <GlassCard key={s.label} className="animate-fadeIn" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{s.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{formatNumber(s.value)}</p>
              </div>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15` }}>
                <s.icon size={20} style={{ color: s.color }} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Filters & Search */}
      <GlassCard padding={false}>
        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter size={14} className="text-[var(--color-text-muted)] mr-1" />
            {statusFilters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                  activeFilter === f
                    ? 'bg-[#F59E0B]/15 text-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.1)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {f}
                {f === 'All' && ` (${automations.length})`}
                {f === 'Active' && ` (${stats.active})`}
                {f === 'Paused' && ` (${automations.filter(a => a.status === 'Paused').length})`}
                {f === 'Draft' && ` (${automations.filter(a => a.status === 'Draft').length})`}
              </button>
            ))}
          </div>
          <div className="relative">
            <Zap size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search automations..."
              className="input-glass text-[12px] py-1.5 pl-8 pr-3 w-52"
            />
          </div>
        </div>
      </GlassCard>

      {/* Automation Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((auto, i) => {
          const TriggerIcon = triggerIconMap[auto.trigger] || Zap;
          const triggerColor = triggerColorMap[auto.trigger] || '#F59E0B';
          const isActive = auto.status === 'Active';
          const isPaused = auto.status === 'Paused';
          const isDraft = auto.status === 'Draft';
          const convRate = auto.executed > 0 ? ((auto.converted / auto.executed) * 100).toFixed(1) : '0.0';

          return (
            <GlassCard key={auto.id} className="animate-fadeIn" style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'both' }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${triggerColor}15` }}>
                    <TriggerIcon size={18} style={{ color: triggerColor }} />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-semibold text-white leading-tight">{auto.name}</h4>
                    <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{auto.trigger}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                  isActive ? 'text-[#22C55E] bg-[#22C55E]/10' :
                  isPaused ? 'text-[#F59E0B] bg-[#F59E0B]/10' :
                  'text-[#94A3B8] bg-[#94A3B8]/10'
                }`}>
                  <StatusDot status={isActive ? 'active' : isPaused ? 'paused' : 'pending'} size="xs" />
                  {auto.status}
                </span>
              </div>

              {/* Connected Nodes (Actions) */}
              <div className="flex items-center gap-1 mb-4 px-1">
                {Array.from({ length: Math.min(auto.actions, 6) }, (_, ni) => (
                  <div key={ni} className="flex items-center gap-1">
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center text-[9px] font-bold ${
                      isActive ? 'bg-[#22C55E]/15 text-[#22C55E]' :
                      isPaused ? 'bg-[#F59E0B]/15 text-[#F59E0B]' :
                      'bg-white/[0.06] text-[var(--color-text-muted)]'
                    }`}>
                      {ni + 1}
                    </div>
                    {ni < Math.min(auto.actions, 6) - 1 && (
                      <ArrowRight size={10} className="text-[var(--color-text-muted)]" />
                    )}
                  </div>
                ))}
                {auto.actions > 6 && (
                  <span className="text-[10px] text-[var(--color-text-muted)] ml-1">+{auto.actions - 6}</span>
                )}
                <span className="text-[10px] text-[var(--color-text-muted)] ml-auto">{auto.actions} actions</span>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-0.5">Executions</p>
                  <p className="text-[14px] font-bold text-white">{formatNumber(auto.executed)}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-0.5">Conversions</p>
                  <p className="text-[14px] font-bold text-[#7C3AED]">{formatNumber(auto.converted)}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-0.5">Conv. Rate</p>
                  <p className="text-[14px] font-bold text-[#22C55E]">{convRate}%</p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    Last run: <span className="text-[var(--color-text-secondary)]">{formatDate(auto.lastRun)}</span>
                  </span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">
                    Created: <span className="text-[var(--color-text-secondary)]">{formatDate(auto.createdAt)}</span>
                  </span>
                </div>
                <button
                  onClick={() => toggleStatus(auto.id)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/20'
                      : isPaused
                        ? 'bg-[#F59E0B]/10 text-[#F59E0B] hover:bg-[#F59E0B]/20'
                        : 'bg-white/[0.05] text-[var(--color-text-muted)] hover:bg-white/[0.08]'
                  }`}
                  title={isActive ? 'Pause automation' : isPaused ? 'Resume automation' : 'Start automation'}
                >
                  {isActive ? <Pause size={14} /> : <Play size={14} />}
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <GlassCard className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-4">
            <Zap size={24} className="text-[#F59E0B]" />
          </div>
          <h3 className="text-[15px] font-semibold text-white mb-1">No automations found</h3>
          <p className="text-[13px] text-[var(--color-text-muted)]">
            {searchQuery ? 'Try a different search term' : activeFilter !== 'All' ? `No ${activeFilter.toLowerCase()} automations` : 'Create your first automation to get started'}
          </p>
        </GlassCard>
      )}
    </div>
  );
}
