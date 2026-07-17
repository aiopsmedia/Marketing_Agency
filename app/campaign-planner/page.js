'use client';
import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Target, Calendar, Users, IndianRupee, TrendingUp, Plus, Eye, Edit3,
  Play, Pause, CheckCircle, Clock, Filter, Search, BarChart3, Megaphone,
  Share2, Mail, MessageCircle, Globe, ChevronLeft, ChevronRight, X,
  ArrowUpDown, LayoutGrid, CalendarDays, List, ExternalLink, Zap,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import StatusDot from '../../components/StatusDot';
import KPICard from '../../components/KPICard';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatCurrency, formatNumber, formatDate } from '../../lib/utils';

const TYPE_CONFIG = {
  'Social Media': { color: '#8B5CF6', icon: Share2, bg: 'rgba(139,92,246,0.12)' },
  'Paid Ads': { color: '#2563EB', icon: Megaphone, bg: 'rgba(37,99,235,0.12)' },
  'Email': { color: '#22C55E', icon: Mail, bg: 'rgba(34,197,94,0.12)' },
  'WhatsApp': { color: '#16A34A', icon: MessageCircle, bg: 'rgba(22,163,74,0.12)' },
  'SEO': { color: '#F59E0B', icon: BarChart3, bg: 'rgba(245,158,11,0.12)' },
  'Content Marketing': { color: '#EC4899', icon: Eye, bg: 'rgba(236,72,153,0.12)' },
  'Influencer': { color: '#7C3AED', icon: Users, bg: 'rgba(124,58,237,0.12)' },
};

const PLATFORM_ICONS = {
  Facebook: Globe, Instagram: Share2, LinkedIn: Users, Twitter: Globe,
  YouTube: Play, Pinterest: LayoutGrid, Threads: MessageCircle,
  'Google Business': Globe, 'Multi-Platform': Globe,
};

const PLATFORM_COLORS = {
  Facebook: '#2563EB', Instagram: '#E1306C', LinkedIn: '#0A66C2', Twitter: '#1DA1F2',
  YouTube: '#FF0000', Pinterest: '#E60023', Threads: '#000000',
  'Google Business': '#4285F4', 'Multi-Platform': '#64748B',
};

const STATUS_MAP = {
  Active: { color: '#22C55E', dot: 'active', bg: 'rgba(34,197,94,0.1)' },
  Paused: { color: '#94A3B8', dot: 'paused', bg: 'rgba(148,163,184,0.1)' },
  Completed: { color: '#3B82F6', dot: 'completed', bg: 'rgba(59,130,246,0.1)' },
  Scheduled: { color: '#A78BFA', dot: 'pending', bg: 'rgba(167,139,250,0.1)' },
  Draft: { color: '#64748B', dot: 'pending', bg: 'rgba(100,116,139,0.1)' },
  Failed: { color: '#EF4444', dot: 'failed', bg: 'rgba(239,68,68,0.1)' },
};

const DETAIL_TABS = [
  { id: 'overview', label: 'Overview', icon: Eye },
  { id: 'content', label: 'Content', icon: Edit3 },
  { id: 'audience', label: 'Audience', icon: Users },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
];

const SORT_OPTIONS = [
  { id: 'name-asc', label: 'Name (A-Z)' },
  { id: 'name-desc', label: 'Name (Z-A)' },
  { id: 'budget-desc', label: 'Budget (High-Low)' },
  { id: 'budget-asc', label: 'Budget (Low-High)' },
  { id: 'spent-desc', label: 'Spend (High-Low)' },
  { id: 'reach-desc', label: 'Reach (High-Low)' },
  { id: 'conversions-desc', label: 'Conversions (High-Low)' },
  { id: 'newest', label: 'Newest First' },
  { id: 'oldest', label: 'Oldest First' },
];

function generateCalendarMonth(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

function BudgetBar({ spent, budget }) {
  const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const barColor = pct > 90 ? '#EF4444' : pct > 70 ? '#F59E0B' : '#22C55E';
  return (
    <div className="mt-2.5">
      <div className="flex items-center justify-between text-[10px] mb-1">
        <span className="text-[var(--color-text-muted)]">Budget Used</span>
        <span className="text-white font-medium">{formatCurrency(spent)} / {formatCurrency(budget)}</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${barColor}CC, ${barColor})` }}
        />
      </div>
    </div>
  );
}

function MetricRow({ label, value, icon: Icon, color }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={13} style={{ color }} />}
        <span className="text-[11px] text-[var(--color-text-muted)]">{label}</span>
      </div>
      <span className="text-[12px] text-white font-medium">{value}</span>
    </div>
  );
}

function CampaignCard({ campaign, index, onClick }) {
  const tc = TYPE_CONFIG[campaign.type] || TYPE_CONFIG['Social Media'];
  const TypeIcon = tc.icon;
  const sc = STATUS_MAP[campaign.status] || STATUS_MAP.Draft;
  const PlatIcon = PLATFORM_ICONS[campaign.platform] || Globe;
  const platColor = PLATFORM_COLORS[campaign.platform] || '#64748B';

  return (
    <GlassCard
      className="animate-fadeIn cursor-pointer group"
      style={{ animationDelay: `${Math.min(index * 30, 300)}ms`, animationFillMode: 'both' }}
      hover
      onClick={() => onClick(campaign)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ background: tc.bg, color: tc.color }}
          >
            <TypeIcon size={16} />
          </div>
          <div className="min-w-0">
            <h4 className="text-[13px] font-semibold text-white truncate group-hover:text-[var(--color-primary)] transition-colors">
              {campaign.name}
            </h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                style={{ background: `${platColor}18`, color: platColor }}
              >
                {campaign.platform}
              </span>
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                style={{ background: tc.bg, color: tc.color }}
              >
                {campaign.type}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
          <StatusDot status={sc.dot} />
          <span className="text-[11px] text-[var(--color-text-muted)]">{campaign.status}</span>
        </div>
      </div>

      <BudgetBar spent={campaign.spent} budget={campaign.budget} />

      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/[0.04]">
        <div className="text-center">
          <p className="text-[10px] text-[var(--color-text-muted)]">Reach</p>
          <p className="text-[12px] text-white font-semibold">{formatNumber(campaign.reach)}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-[var(--color-text-muted)]">Clicks</p>
          <p className="text-[12px] text-white font-semibold">{formatNumber(campaign.clicks)}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-[var(--color-text-muted)]">Conv.</p>
          <p className="text-[12px] text-white font-semibold">{formatNumber(campaign.conversions)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center gap-1.5">
          <Calendar size={11} className="text-[var(--color-text-muted)]" />
          <span className="text-[10px] text-[var(--color-text-muted)]">
            {formatDate(campaign.startDate)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users size={11} className="text-[var(--color-text-muted)]" />
          <span className="text-[10px] text-[var(--color-text-muted)]">
            {campaign.assignedTo}
          </span>
        </div>
      </div>
    </GlassCard>
  );
}

function CampaignDetailPanel({ campaign, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  if (!campaign) return null;

  const tc = TYPE_CONFIG[campaign.type] || TYPE_CONFIG['Social Media'];
  const sc = STATUS_MAP[campaign.status] || STATUS_MAP.Draft;
  const spendPct = campaign.budget > 0 ? ((campaign.spent / campaign.budget) * 100).toFixed(1) : 0;
  const daysLeft = Math.max(0, Math.ceil((new Date(campaign.endDate) - new Date()) / 86400000));

  const calendarEvents = [
    { date: formatDate(campaign.startDate), label: 'Campaign Start', color: '#22C55E' },
    { date: formatDate(campaign.endDate), label: 'Campaign End', color: '#EF4444' },
    { date: formatDate(campaign.createdAt), label: 'Created', color: '#64748B' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" />
      <div
        className="relative h-full w-full max-w-2xl glass-card-static animate-slideInRight overflow-y-auto"
        style={{ animationFillMode: 'both' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-white/[0.06] bg-[rgba(10,15,30,0.95)] backdrop-blur-xl">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: tc.bg, color: tc.color }}
            >
              <tc.icon size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-white truncate">{campaign.name}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <StatusDot status={sc.dot} size="xs" />
                <span className="text-[11px]" style={{ color: sc.color }}>{campaign.status}</span>
                <span className="text-[10px] text-[var(--color-text-muted)]">|</span>
                <span className="text-[11px] text-[var(--color-text-muted)]">{campaign.type}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center gap-1 p-1.5 mx-5 mt-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          {DETAIL_TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 flex-1 justify-center ${
                  isActive
                    ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)] shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <tab.icon size={12} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-5">
          {activeTab === 'overview' && (
            <div className="space-y-5 animate-fadeIn">
              <GlassCard hover={false} padding={false} className="p-4">
                <p className="text-[12px] text-[var(--color-text-muted)] mb-2">Description</p>
                <p className="text-[13px] text-white/80 leading-relaxed">{campaign.description}</p>
              </GlassCard>

              <div className="grid grid-cols-2 gap-3">
                <GlassCard hover={false} padding={false} className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <IndianRupee size={14} className="text-[#2563EB]" />
                    <span className="text-[11px] font-medium text-[var(--color-text-muted)]">Budget</span>
                  </div>
                  <p className="text-lg font-bold text-white">{formatCurrency(campaign.budget)}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-1">{spendPct}% utilized</p>
                  <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden mt-2">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
                      style={{ width: `${spendPct}%` }}
                    />
                  </div>
                </GlassCard>

                <GlassCard hover={false} padding={false} className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp size={14} className="text-[#22C55E]" />
                    <span className="text-[11px] font-medium text-[var(--color-text-muted)]">Performance</span>
                  </div>
                  <p className="text-lg font-bold text-white">{campaign.roas}x <span className="text-[11px] font-normal text-[var(--color-text-muted)]">ROAS</span></p>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-1">CTR: {campaign.ctr}%</p>
                </GlassCard>
              </div>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Key Metrics</h4>
                <div className="divide-y divide-white/[0.04]">
                  <MetricRow label="Total Reach" value={formatNumber(campaign.reach)} icon={Eye} color="#3B82F6" />
                  <MetricRow label="Impressions" value={formatNumber(campaign.impressions)} icon={BarChart3} color="#2563EB" />
                  <MetricRow label="Total Clicks" value={formatNumber(campaign.clicks)} icon={Zap} color="#22C55E" />
                  <MetricRow label="Conversions" value={formatNumber(campaign.conversions)} icon={Target} color="#F59E0B" />
                  <MetricRow label="Engagement" value={formatNumber(campaign.engagement)} icon={Share2} color="#7C3AED" />
                  <MetricRow label="Followers Gained" value={formatNumber(campaign.followers)} icon={Users} color="#EC4899" />
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Cost Analysis</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">CPC</p>
                    <p className="text-sm font-bold text-[#2563EB]">{formatCurrency(campaign.cpc)}</p>
                  </div>
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">CPA</p>
                    <p className="text-sm font-bold text-[#F59E0B]">{formatCurrency(campaign.cpa)}</p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Campaign Info</h4>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="text-[var(--color-text-muted)]">Platform</span>
                    <p className="text-white font-medium mt-0.5">{campaign.platform}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Type</span>
                    <p className="text-white font-medium mt-0.5">{campaign.type}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Assigned To</span>
                    <p className="text-white font-medium mt-0.5">{campaign.assignedTo}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Days Remaining</span>
                    <p className="text-white font-medium mt-0.5">{daysLeft > 0 ? `${daysLeft} days` : 'Ended'}</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-4 animate-fadeIn">
              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Content Strategy</h4>
                <p className="text-[12px] text-[var(--color-text-muted)] leading-relaxed mb-4">
                  {campaign.description}
                </p>
                <div className="space-y-2">
                  {[
                    { label: 'Primary CTA', value: 'Enroll Now / Learn More', icon: ExternalLink },
                    { label: 'Content Tone', value: 'Professional, Inspiring, Trust-building', icon: Edit3 },
                    { label: 'Visual Style', value: 'Modern, Clean, Education-focused', icon: Eye },
                    { label: 'Hashtag Strategy', value: '#EducationExcellence #QualityEducation', icon: Share2 },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                      <div className="flex items-center gap-2">
                        <item.icon size={12} className="text-[var(--color-text-muted)]" />
                        <span className="text-[11px] text-[var(--color-text-muted)]">{item.label}</span>
                      </div>
                      <span className="text-[11px] text-white font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Engagement Breakdown</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Reach', value: formatNumber(campaign.reach), color: '#3B82F6' },
                    { label: 'Impressions', value: formatNumber(campaign.impressions), color: '#2563EB' },
                    { label: 'Engagement', value: formatNumber(campaign.engagement), color: '#7C3AED' },
                  ].map((m, i) => (
                    <div key={i} className="glass-card-static p-3 rounded-xl text-center">
                      <p className="text-[10px] text-[var(--color-text-muted)] mb-1">{m.label}</p>
                      <p className="text-sm font-bold" style={{ color: m.color }}>{m.value}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Performance Metrics</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'CTR', value: `${campaign.ctr}%` },
                    { label: 'CPC', value: formatCurrency(campaign.cpc) },
                    { label: 'ROAS', value: `${campaign.roas}x` },
                    { label: 'CPA', value: formatCurrency(campaign.cpa) },
                  ].map((m, i) => (
                    <div key={i} className="glass-card-static p-3 rounded-xl text-center">
                      <p className="text-[10px] text-[var(--color-text-muted)] mb-1">{m.label}</p>
                      <p className="text-sm font-bold text-white">{m.value}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === 'audience' && (
            <div className="space-y-4 animate-fadeIn">
              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Target Audience Segments</h4>
                <div className="space-y-2">
                  {campaign.targetAudience.map((seg, idx) => {
                    const segColors = ['#2563EB', '#22C55E', '#F59E0B', '#7C3AED', '#EC4899', '#06B6D4'];
                    return (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: `${segColors[idx % segColors.length]}18`, color: segColors[idx % segColors.length] }}
                        >
                          <Users size={14} />
                        </div>
                        <div>
                          <p className="text-[12px] font-medium text-white">{seg}</p>
                          <p className="text-[10px] text-[var(--color-text-muted)]">Primary segment</p>
                        </div>
                        <div className="ml-auto">
                          <div className="w-16 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${60 + Math.random() * 40}%`, background: segColors[idx % segColors.length] }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Audience Insights</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">Total Reach</p>
                    <p className="text-sm font-bold text-[#3B82F6]">{formatNumber(campaign.reach)}</p>
                  </div>
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">Conversions</p>
                    <p className="text-sm font-bold text-[#22C55E]">{formatNumber(campaign.conversions)}</p>
                  </div>
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">Clicks</p>
                    <p className="text-sm font-bold text-[#F59E0B]">{formatNumber(campaign.clicks)}</p>
                  </div>
                  <div className="glass-card-static p-3 rounded-xl text-center">
                    <p className="text-[10px] text-[var(--color-text-muted)]">Followers</p>
                    <p className="text-sm font-bold text-[#7C3AED]">{formatNumber(campaign.followers)}</p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Conversion Funnel</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Impressions', value: campaign.impressions, pct: 100, color: '#2563EB' },
                    { label: 'Reach', value: campaign.reach, pct: Math.round((campaign.reach / campaign.impressions) * 100), color: '#3B82F6' },
                    { label: 'Clicks', value: campaign.clicks, pct: Math.round((campaign.clicks / campaign.reach) * 100) || 1, color: '#22C55E' },
                    { label: 'Conversions', value: campaign.conversions, pct: Math.round((campaign.conversions / campaign.clicks) * 100) || 1, color: '#F59E0B' },
                  ].map((step, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-[var(--color-text-muted)]">{step.label}</span>
                        <span className="text-white font-medium">{formatNumber(step.value)}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(step.pct, 100)}%`, background: step.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-4 animate-fadeIn">
              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Campaign Timeline</h4>
                <div className="space-y-3">
                  {calendarEvents.map((ev, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: ev.color }} />
                      <div className="flex-1 glass-card-static p-3 rounded-xl">
                        <p className="text-[12px] font-medium text-white">{ev.label}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{ev.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Budget Distribution</h4>
                <div className="glass-card-static p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-[var(--color-text-muted)]">Total Budget</span>
                    <span className="text-[12px] text-white font-semibold">{formatCurrency(campaign.budget)}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-[var(--color-text-muted)]">Total Spent</span>
                    <span className="text-[12px] text-[#F59E0B] font-semibold">{formatCurrency(campaign.spent)}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-[var(--color-text-muted)]">Remaining</span>
                    <span className="text-[12px] text-[#22C55E] font-semibold">{formatCurrency(Math.max(0, campaign.budget - campaign.spent))}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden mt-3">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%`,
                        background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
                      }}
                    />
                  </div>
                </div>
              </GlassCard>

              <GlassCard hover={false} padding={false} className="p-4">
                <h4 className="text-[12px] font-semibold text-white mb-3">Schedule Details</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Start Date', value: formatDate(campaign.startDate) },
                    { label: 'End Date', value: formatDate(campaign.endDate) },
                    { label: 'Created', value: formatDate(campaign.createdAt) },
                    { label: 'Duration', value: daysLeft > 0 ? `${daysLeft} days left` : 'Ended' },
                  ].map((item, i) => (
                    <div key={i} className="glass-card-static p-3 rounded-xl">
                      <p className="text-[10px] text-[var(--color-text-muted)] mb-1">{item.label}</p>
                      <p className="text-[12px] text-white font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CalendarView({ campaigns }) {
  const [viewDate, setViewDate] = useState(new Date());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const cells = generateCalendarMonth(year, month);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const campaignMap = useMemo(() => {
    const map = {};
    campaigns.forEach(c => {
      const start = new Date(c.startDate);
      const end = new Date(c.endDate);
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        if (d.getMonth() === month && d.getFullYear() === year) {
          const key = d.getDate();
          if (!map[key]) map[key] = [];
          map[key].push(c);
        }
      }
    });
    return map;
  }, [campaigns, month, year]);

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <GlassCard hover={false}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <CalendarDays size={15} className="text-[#7C3AED]" />
          Campaign Calendar
        </h3>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
            <ChevronLeft size={14} />
          </button>
          <span className="text-[12px] font-medium text-white min-w-[120px] text-center">{monthLabel}</span>
          <button onClick={nextMonth} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px">
        {dayNames.map(d => (
          <div key={d} className="text-center py-2 text-[10px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} className="min-h-[70px]" />;
          const dayCampaigns = campaignMap[day] || [];
          const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
          return (
            <div
              key={day}
              className={`min-h-[70px] p-1.5 rounded-lg border transition-all duration-200 hover:bg-white/[0.03] ${
                isToday
                  ? 'border-[var(--color-primary)]/30 bg-[var(--color-primary)]/5'
                  : 'border-white/[0.04]'
              }`}
            >
              <span className={`text-[10px] font-medium ${isToday ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}>
                {day}
              </span>
              <div className="mt-1 space-y-0.5">
                {dayCampaigns.slice(0, 3).map(c => {
                  const sc = STATUS_MAP[c.status] || STATUS_MAP.Draft;
                  return (
                    <div
                      key={c.id}
                      className="text-[8px] leading-tight px-1 py-0.5 rounded truncate"
                      style={{ background: `${sc.color}18`, color: sc.color }}
                      title={c.name}
                    >
                      {c.name}
                    </div>
                  );
                })}
                {dayCampaigns.length > 3 && (
                  <span className="text-[8px] text-[var(--color-text-muted)]">+{dayCampaigns.length - 3} more</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

export default function CampaignPlannerPage() {
  const [data, setData] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const allCampaigns = useMemo(() => data?.campaigns || [], [data]);

  const campaigns = useMemo(() => {
    let result = [...allCampaigns];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q) ||
        c.assignedTo.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'All') {
      result = result.filter(c => c.status === statusFilter);
    }
    if (typeFilter !== 'All') {
      result = result.filter(c => c.type === typeFilter);
    }
    if (platformFilter !== 'All') {
      result = result.filter(c => c.platform === platformFilter);
    }

    switch (sortBy) {
      case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name)); break;
      case 'budget-desc': result.sort((a, b) => b.budget - a.budget); break;
      case 'budget-asc': result.sort((a, b) => a.budget - b.budget); break;
      case 'spent-desc': result.sort((a, b) => b.spent - a.spent); break;
      case 'reach-desc': result.sort((a, b) => b.reach - a.reach); break;
      case 'conversions-desc': result.sort((a, b) => b.conversions - a.conversions); break;
      case 'oldest': result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); break;
      case 'newest':
      default: result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
    }

    return result;
  }, [allCampaigns, searchQuery, statusFilter, typeFilter, platformFilter, sortBy]);

  const totalBudget = useMemo(() => campaigns.reduce((s, c) => s + c.budget, 0), [campaigns]);
  const totalSpent = useMemo(() => campaigns.reduce((s, c) => s + c.spent, 0), [campaigns]);
  const activeCount = useMemo(() => campaigns.filter(c => c.status === 'Active').length, [campaigns]);
  const completedCount = useMemo(() => campaigns.filter(c => c.status === 'Completed').length, [campaigns]);

  const statuses = useMemo(() => ['All', ...new Set(allCampaigns.map(c => c.status))], [allCampaigns]);
  const types = useMemo(() => ['All', ...new Set(allCampaigns.map(c => c.type))], [allCampaigns]);
  const platforms = useMemo(() => ['All', ...new Set(allCampaigns.map(c => c.platform))], [allCampaigns]);

  const handleCampaignClick = useCallback((campaign) => {
    setSelectedCampaign(campaign);
    setShowDetail(true);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setShowDetail(false);
    setTimeout(() => setSelectedCampaign(null), 300);
  }, []);

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="skeleton h-7 w-56 mb-2" />
            <div className="skeleton h-4 w-80" />
          </div>
          <div className="skeleton h-10 w-44 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-4 w-24 mb-3" />
              <div className="skeleton h-8 w-32 mb-3" />
              <div className="skeleton h-3 w-20" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-5 w-40 mb-3" />
              <div className="skeleton h-3 w-24 mb-4" />
              <div className="skeleton h-1.5 w-full mb-4" />
              <div className="skeleton h-3 w-32 mb-2" />
              <div className="skeleton h-3 w-28" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Target size={24} className="text-[#7C3AED]" />
            Campaign Planner
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Plan, execute, and track {formatNumber(allCampaigns.length)} campaigns across all channels
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'calendar' : 'grid')}
            className="btn-secondary text-xs flex items-center gap-1.5"
          >
            {viewMode === 'grid' ? <CalendarDays size={14} /> : <LayoutGrid size={14} />}
            {viewMode === 'grid' ? 'Calendar View' : 'Grid View'}
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary text-xs flex items-center gap-1.5"
          >
            <Filter size={14} />
            Filters
          </button>
          <button
            onClick={() => setShowAdminModal(true)}
            className="btn-primary text-xs flex items-center gap-1.5"
          >
            <Plus size={14} />
            Create Campaign
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Campaigns" value={campaigns.length} change={14.2} icon={Megaphone} color="#7C3AED" delay={0} />
        <KPICard title="Active" value={activeCount} change={8.7} icon={Play} color="#22C55E" delay={50} />
        <KPICard title="Completed" value={completedCount} change={11.3} icon={CheckCircle} color="#3B82F6" delay={100} />
        <KPICard title="Total Budget" value={totalBudget} change={18.5} icon={IndianRupee} color="#F59E0B" delay={150} />
      </div>

      {/* Filters Bar */}
      {showFilters && (
        <GlassCard hover={false} className="animate-fadeIn">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[12px] font-semibold text-white flex items-center gap-1.5">
              <Filter size={13} className="text-[var(--color-primary)]" />
              Filters & Sort
            </h3>
            <button onClick={() => setShowFilters(false)} className="text-[var(--color-text-muted)] hover:text-white transition-colors">
              <X size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] text-[var(--color-text-muted)] mb-1 block uppercase tracking-wider">Status</label>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="input-glass w-full text-[12px] py-2 px-3"
              >
                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-[var(--color-text-muted)] mb-1 block uppercase tracking-wider">Type</label>
              <select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
                className="input-glass w-full text-[12px] py-2 px-3"
              >
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-[var(--color-text-muted)] mb-1 block uppercase tracking-wider">Platform</label>
              <select
                value={platformFilter}
                onChange={e => setPlatformFilter(e.target.value)}
                className="input-glass w-full text-[12px] py-2 px-3"
              >
                {platforms.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-[var(--color-text-muted)] mb-1 block uppercase tracking-wider">Sort By</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input-glass w-full text-[12px] py-2 px-3"
              >
                {SORT_OPTIONS.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </div>
          </div>
          {(statusFilter !== 'All' || typeFilter !== 'All' || platformFilter !== 'All') && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.04]">
              <span className="text-[10px] text-[var(--color-text-muted)]">Active filters:</span>
              {statusFilter !== 'All' && (
                <button onClick={() => setStatusFilter('All')} className="text-[10px] px-2 py-0.5 rounded-md bg-[#7C3AED]/15 text-[#7C3AED] font-medium flex items-center gap-1">
                  {statusFilter} <X size={10} />
                </button>
              )}
              {typeFilter !== 'All' && (
                <button onClick={() => setTypeFilter('All')} className="text-[10px] px-2 py-0.5 rounded-md bg-[#2563EB]/15 text-[#2563EB] font-medium flex items-center gap-1">
                  {typeFilter} <X size={10} />
                </button>
              )}
              {platformFilter !== 'All' && (
                <button onClick={() => setPlatformFilter('All')} className="text-[10px] px-2 py-0.5 rounded-md bg-[#22C55E]/15 text-[#22C55E] font-medium flex items-center gap-1">
                  {platformFilter} <X size={10} />
                </button>
              )}
              <button
                onClick={() => { setStatusFilter('All'); setTypeFilter('All'); setPlatformFilter('All'); }}
                className="text-[10px] text-[var(--color-text-muted)] hover:text-white ml-auto transition-colors"
              >
                Clear all
              </button>
            </div>
          )}
        </GlassCard>
      )}

      {/* Status Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-x-auto">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                statusFilter === s
                  ? 'bg-white/10 text-white'
                  : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {s}
              {s !== 'All' && (
                <span className="ml-1 text-[9px] opacity-60">
                  {allCampaigns.filter(c => c.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative flex-1 sm:max-w-xs ml-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search {0} campaigns..."
            className="input-glass w-full pl-9 pr-3 py-2 text-[12px]"
          />
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-[var(--color-text-muted)]">
          Showing <span className="text-white font-medium">{campaigns.length}</span> of {allCampaigns.length} campaigns
          {totalSpent > 0 && (
            <> &middot; Total spend: <span className="text-[#F59E0B] font-medium">{formatCurrency(totalSpent)}</span></>
          )}
        </p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-[var(--color-text-muted)] hover:text-white'}`}
          >
            <LayoutGrid size={13} />
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${viewMode === 'calendar' ? 'bg-white/10 text-white' : 'text-[var(--color-text-muted)] hover:text-white'}`}
          >
            <CalendarDays size={13} />
          </button>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'calendar' ? (
        <CalendarView campaigns={campaigns} />
      ) : (
        <>
          {campaigns.length === 0 ? (
            <GlassCard hover={false} className="text-center py-12">
              <Target size={36} className="mx-auto mb-3 text-[var(--color-text-muted)] opacity-50" />
              <p className="text-sm text-[var(--color-text-muted)]">No campaigns match your filters</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => { setSearchQuery(''); setStatusFilter('All'); setTypeFilter('All'); setPlatformFilter('All'); }}
                className="btn-secondary text-xs mt-4"
              >
                Reset Filters
              </button>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {campaigns.slice(0, 50).map((campaign, i) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  index={i}
                  onClick={handleCampaignClick}
                />
              ))}
            </div>
          )}
          {campaigns.length > 50 && (
            <div className="text-center py-4">
              <p className="text-[12px] text-[var(--color-text-muted)]">
                Showing 50 of {campaigns.length} results. Use filters to narrow down.
              </p>
            </div>
          )}
        </>
      )}

      {/* Detail Slide-over */}
      {showDetail && (
        <CampaignDetailPanel campaign={selectedCampaign} onClose={handleCloseDetail} />
      )}

      {/* Admin Restriction Modal */}
      <AdminRestrictionModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
    </div>
  );
}
