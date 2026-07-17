'use client';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import {
  Plus, Search, Filter, Megaphone, Target, Eye, MousePointerClick, TrendingUp,
  DollarSign, BarChart3, Activity, RefreshCw, ChevronDown, Zap, AlertTriangle,
  CheckCircle2, XCircle, Pause, Clock, ArrowUpRight, ArrowDownRight, Globe,
  Building2, BarChart2, Layers, Settings2, Download, MoreVertical,
  Shield, Sparkles, PieChart, Users,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import { AdminRestrictionModal, Modal } from '../../components/Modal';
import StatusDot from '../../components/StatusDot';
import KPICard from '../../components/KPICard';
import { initData } from '../../lib/store';
import { formatCurrency, formatNumber, formatDate } from '../../lib/utils';

const PLATFORM_ICONS = { Meta: Globe, Google: BarChart2, LinkedIn: Building2 };
const PLATFORM_COLORS = { Meta: '#2563EB', Google: '#22C55E', LinkedIn: '#7C3AED' };

const healthConfig = {
  Excellent: { color: '#22C55E', bg: 'rgba(34,197,94,0.1)', label: 'Excellent' },
  Good: { color: '#2563EB', bg: 'rgba(37,99,235,0.1)', label: 'Good' },
  Average: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', label: 'Average' },
  'Needs Attention': { color: '#EF4444', bg: 'rgba(239,68,68,0.1)', label: 'Needs Attention' },
};

const customTooltipStyle = {
  background: 'rgba(15, 23, 42, 0.9)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '12px',
  color: 'white',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
};

function generateLiveChartData(base = 50, variance = 20, points = 24) {
  const now = new Date();
  return Array.from({ length: points }, (_, i) => {
    const t = new Date(now.getTime() - (points - 1 - i) * 5 * 60000);
    return {
      time: t.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      impressions: Math.floor(base * 100 + (Math.random() - 0.5) * variance * 100),
      clicks: Math.floor(base * 5 + (Math.random() - 0.5) * variance * 5),
      conversions: Math.floor(base * 0.5 + (Math.random() - 0.5) * variance * 0.5),
    };
  });
}

function BudgetBar({ spent, budget }) {
  const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const barColor = pct > 90 ? '#EF4444' : pct > 70 ? '#F59E0B' : '#22C55E';
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-[11px] mb-1.5">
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

function MetricPill({ label, value, icon: Icon, color = 'var(--color-text-secondary)' }) {
  return (
    <div className="flex items-center gap-1.5 text-[11px]">
      {Icon && <Icon size={11} style={{ color }} />}
      <span className="text-[var(--color-text-muted)]">{label}</span>
      <span className="text-white font-medium ml-auto">{value}</span>
    </div>
  );
}

function CampaignCard({ ad, index }) {
  const hc = healthConfig[ad.health] || healthConfig.Average;
  const PlatformIcon = PLATFORM_ICONS[ad.platform] || Globe;
  const platColor = PLATFORM_COLORS[ad.platform] || '#64748B';

  return (
    <GlassCard
      className="animate-fadeIn"
      style={{ animationDelay: `${index * 40}ms`, animationFillMode: 'both' }}
      hover
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${platColor}18`, color: platColor }}
          >
            <PlatformIcon size={16} />
          </div>
          <div className="min-w-0">
            <h4 className="text-[13px] font-semibold text-white truncate">{ad.name}</h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                style={{ background: `${platColor}18`, color: platColor }}
              >
                {ad.platform}
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)]">{ad.objective}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
          <StatusDot status={ad.status === 'Active' ? 'active' : ad.status === 'Paused' ? 'paused' : ad.status === 'Completed' ? 'completed' : 'failed'} />
          <span className="text-[11px] text-[var(--color-text-muted)]">{ad.status}</span>
        </div>
      </div>

      <BudgetBar spent={ad.spent} budget={ad.budget} />

      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/[0.04]">
        <MetricPill label="CTR" value={`${ad.ctr}%`} icon={MousePointerClick} color="#2563EB" />
        <MetricPill label="CPC" value={formatCurrency(ad.cpc)} icon={DollarSign} color="#7C3AED" />
        <MetricPill label="CPA" value={formatCurrency(ad.cpa)} icon={Target} color="#F59E0B" />
      </div>

      <div className="grid grid-cols-3 gap-2 mt-2">
        <MetricPill label="ROAS" value={`${ad.roas}x`} icon={TrendingUp} color="#22C55E" />
        <MetricPill label="Conv." value={formatNumber(ad.conversions)} icon={Zap} color="#22C55E" />
        <MetricPill label="Reach" value={formatNumber(ad.reach)} icon={Eye} color="#3B82F6" />
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
        <div className="flex items-center gap-2">
          <span
            className="text-[10px] font-semibold px-2 py-1 rounded-lg"
            style={{ background: hc.bg, color: hc.color }}
          >
            {hc.label}
          </span>
        </div>
        <span className="text-[10px] text-[var(--color-text-muted)]">
          {formatCurrency(ad.spent)} spent
        </span>
      </div>
    </GlassCard>
  );
}

export default function AdsManagerPage() {
  const [data, setData] = useState(null);
  const [platformTab, setPlatformTab] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [liveChartData, setLiveChartData] = useState(() => generateLiveChartData());
  const [liveMetrics, setLiveMetrics] = useState({ impressions: 0, clicks: 0, conversions: 0 });
  const chartTimerRef = useRef(null);

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  useEffect(() => {
    chartTimerRef.current = setInterval(() => {
      setLiveChartData(prev => {
        const next = [...prev.slice(1)];
        const now = new Date();
        next.push({
          time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          impressions: Math.floor(5000 + Math.random() * 3000),
          clicks: Math.floor(200 + Math.random() * 150),
          conversions: Math.floor(10 + Math.random() * 25),
        });
        return next;
      });
      setLiveMetrics({
        impressions: Math.floor(5000 + Math.random() * 3000),
        clicks: Math.floor(200 + Math.random() * 150),
        conversions: Math.floor(10 + Math.random() * 25),
      });
    }, 5000);
    return () => clearInterval(chartTimerRef.current);
  }, []);

  const ads = useMemo(() => data?.ads || [], [data]);

  const filteredAds = useMemo(() => {
    let result = ads;
    if (platformTab !== 'All') result = result.filter(a => a.platform === platformTab);
    if (statusFilter !== 'All') result = result.filter(a => a.status === statusFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.platform.toLowerCase().includes(q) ||
        a.objective.toLowerCase().includes(q)
      );
    }
    return result;
  }, [ads, platformTab, statusFilter, searchQuery]);

  const totalSpent = useMemo(() => filteredAds.reduce((s, a) => s + a.spent, 0), [filteredAds]);
  const activeCampaigns = useMemo(() => filteredAds.filter(a => a.status === 'Active').length, [filteredAds]);
  const totalConversions = useMemo(() => filteredAds.reduce((s, a) => s + a.conversions, 0), [filteredAds]);
  const avgRoas = useMemo(() => {
    if (filteredAds.length === 0) return 0;
    return (filteredAds.reduce((s, a) => s + a.roas, 0) / filteredAds.length).toFixed(1);
  }, [filteredAds]);

  const platforms = useMemo(() => ['All', ...new Set(ads.map(a => a.platform))], [ads]);
  const statuses = useMemo(() => ['All', ...new Set(ads.map(a => a.status))], [ads]);

  const handleRefresh = useCallback(() => {
    setLiveChartData(generateLiveChartData());
    setLiveMetrics({
      impressions: Math.floor(5000 + Math.random() * 3000),
      clicks: Math.floor(200 + Math.random() * 150),
      conversions: Math.floor(10 + Math.random() * 25),
    });
  }, []);

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="skeleton h-7 w-48 mb-2" />
            <div className="skeleton h-4 w-72" />
          </div>
          <div className="skeleton h-10 w-40 rounded-xl" />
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
            <Megaphone size={24} className="text-[#2563EB]" />
            Ads Manager
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Monitor and manage your advertising campaigns across all platforms
          </p>
        </div>
        <div className="flex items-center gap-2">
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
        <KPICard title="Total Spent" value={totalSpent} change={12.5} icon={DollarSign} color="#2563EB" delay={0} />
        <KPICard title="Active Campaigns" value={activeCampaigns} change={8.3} icon={Megaphone} color="#22C55E" delay={50} />
        <KPICard title="Total Conversions" value={totalConversions} change={15.7} icon={Target} color="#7C3AED" delay={100} />
        <KPICard title="Average ROAS" value={avgRoas} change={5.2} icon={TrendingUp} color="#F59E0B" delay={150} suffix="x" />
      </div>

      {/* Platform Tabs + Status Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          {platforms.map(p => {
            const isActive = platformTab === p;
            const PIcon = PLATFORM_ICONS[p] || Layers;
            return (
              <button
                key={p}
                onClick={() => setPlatformTab(p)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#2563EB]/20 text-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {p !== 'All' && <PIcon size={13} />}
                {p}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 ${
                statusFilter === s
                  ? 'bg-white/10 text-white'
                  : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 sm:max-w-xs ml-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search campaigns..."
            className="input-glass w-full pl-9 pr-3 py-2 text-[12px]"
          />
        </div>
      </div>

      {/* Live Performance Chart */}
      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Activity size={15} className="text-[#22C55E]" />
              Live Ad Performance
            </h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Real-time metrics updating every 5 seconds</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                <span className="text-[var(--color-text-muted)]">Impressions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                <span className="text-[var(--color-text-muted)]">Clicks</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
                <span className="text-[var(--color-text-muted)]">Conversions</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-[var(--color-secondary)]">
                <span className="status-dot active" />
                <span>Live</span>
              </div>
              <button onClick={handleRefresh} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
                <RefreshCw size={13} />
              </button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="glass-card-static p-3 text-center rounded-xl">
            <p className="text-[11px] text-[var(--color-text-muted)] mb-1">Live Impressions</p>
            <p className="text-lg font-bold text-[#2563EB]">{formatNumber(liveMetrics.impressions)}</p>
          </div>
          <div className="glass-card-static p-3 text-center rounded-xl">
            <p className="text-[11px] text-[var(--color-text-muted)] mb-1">Live Clicks</p>
            <p className="text-lg font-bold text-[#22C55E]">{formatNumber(liveMetrics.clicks)}</p>
          </div>
          <div className="glass-card-static p-3 text-center rounded-xl">
            <p className="text-[11px] text-[var(--color-text-muted)] mb-1">Live Conversions</p>
            <p className="text-lg font-bold text-[#7C3AED]">{formatNumber(liveMetrics.conversions)}</p>
          </div>
        </div>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={liveChartData}>
              <defs>
                <linearGradient id="gradImp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradClk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradConv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Area type="monotone" dataKey="impressions" stroke="#2563EB" strokeWidth={2} fill="url(#gradImp)" />
              <Area type="monotone" dataKey="clicks" stroke="#22C55E" strokeWidth={2} fill="url(#gradClk)" />
              <Area type="monotone" dataKey="conversions" stroke="#7C3AED" strokeWidth={2} fill="url(#gradConv)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Campaign Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Campaign Overview</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
              {filteredAds.length} campaign{filteredAds.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
        {filteredAds.length === 0 ? (
          <GlassCard hover={false} className="text-center py-12">
            <AlertTriangle size={36} className="mx-auto mb-3 text-[var(--color-warning)] opacity-50" />
            <p className="text-sm text-[var(--color-text-muted)]">No campaigns match your filters</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">Try adjusting your search or filter criteria</p>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAds.map((ad, i) => (
              <CampaignCard key={ad.id} ad={ad} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Admin Restriction Modal */}
      <AdminRestrictionModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
    </div>
  );
}
