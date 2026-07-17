'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { TrendingUp, Users, Eye, MousePointerClick, Target, IndianRupee, BarChart3, Activity, ArrowUpRight, ArrowDownRight, Calendar, Filter } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import { initData } from '../../lib/store';
import { formatCurrency, formatNumber, formatDate } from '../../lib/utils';

const PERIOD_TABS = ['7 Days', '30 Days', '90 Days', '12 Months'];

const customTooltipStyle = {
  background: 'rgba(15, 23, 42, 0.9)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '12px',
  color: 'white',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
};

const trafficSourceColors = ['#2563EB', '#22C55E', '#7C3AED', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899'];

const socialPlatforms = ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'Twitter'];

const contentTypes = ['Instagram Reel', 'Blog Post', 'YouTube Video', 'Carousel Post', 'LinkedIn Article', 'Email Newsletter', 'WhatsApp Broadcast', 'SEO Landing Page'];

function AnimatedCounter({ value, prefix = '', suffix = '', duration = 1200, delay = 0 }) {
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const target = typeof value === 'number' ? value : parseFloat(value) || 0;
    const startTime = Date.now();
    const timer = setTimeout(() => {
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.floor(target * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      animate();
    }, delay);
    return () => clearTimeout(timer);
  }, [value, duration, delay]);

  return <>{prefix}{formatNumber(display)}{suffix}</>;
}

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [activePeriod, setActivePeriod] = useState('30 Days');
  const [liveMetrics, setLiveMetrics] = useState({ sessions: 0, pageViews: 0, activeUsers: 0, bounceRate: 0 });
  const [liveTick, setLiveTick] = useState(0);

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setLiveTick(v => v + 1), 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setLiveMetrics({
      sessions: 847 + Math.floor(Math.random() * 200),
      pageViews: 3241 + Math.floor(Math.random() * 500),
      activeUsers: 312 + Math.floor(Math.random() * 80),
      bounceRate: parseFloat((32 + Math.random() * 10).toFixed(1)),
    });
  }, [liveTick]);

  const periodMultiplier = useMemo(() => {
    switch (activePeriod) {
      case '7 Days': return 0.25;
      case '30 Days': return 1;
      case '90 Days': return 3;
      case '12 Months': return 12;
      default: return 1;
    }
  }, [activePeriod]);

  const analyticsData = useMemo(() => {
    if (!data) return null;

    const campaigns = data.campaigns || [];
    const leads = data.leads || [];
    const ads = data.ads || [];
    const posts = data.posts || [];
    const emailCampaigns = data.emailCampaigns || [];

    const totalRevenue = campaigns.reduce((s, c) => s + c.budget, 0) + ads.reduce((s, a) => s + a.budget, 0);
    const totalTraffic = campaigns.reduce((s, c) => s + c.impressions, 0) + ads.reduce((s, a) => s + a.impressions, 0);
    const totalLeads = leads.length;
    const totalConversions = campaigns.reduce((s, c) => s + c.conversions, 0) + ads.reduce((s, a) => s + a.conversions, 0);
    const totalClicks = campaigns.reduce((s, c) => s + c.clicks, 0) + ads.reduce((s, a) => s + a.clicks, 0);
    const conversionRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(1) : 0;
    const totalSpent = campaigns.reduce((s, c) => s + c.spent, 0) + ads.reduce((s, a) => s + a.spent, 0);
    const roi = totalSpent > 0 ? (((totalRevenue - totalSpent) / totalSpent) * 100).toFixed(0) : 0;

    const revenueTrend = Array.from({ length: 12 }, (_, i) => {
      const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i];
      const base = 180000 + Math.floor(Math.random() * 400000);
      return {
        month,
        revenue: Math.floor(base * (0.6 + i * 0.06)),
        profit: Math.floor(base * (0.3 + i * 0.04)),
        expenses: Math.floor(base * (0.3 + i * 0.02)),
      };
    });

    const sourceCounts = {};
    leads.forEach(l => {
      sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1;
    });
    const trafficSources = Object.entries(sourceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([name, value], i) => ({
        name,
        value,
        color: trafficSourceColors[i % trafficSourceColors.length],
      }));

    const topCampaigns = [...campaigns]
      .sort((a, b) => b.reach - a.reach)
      .slice(0, 8)
      .map(c => ({
        name: c.name.length > 18 ? c.name.slice(0, 16) + '...' : c.name,
        fullName: c.name,
        reach: c.reach,
        conversions: c.conversions,
        ctr: c.ctr,
      }));

    const monthlyFollowers = socialPlatforms.map(platform => {
      let base = platform === 'Instagram' ? 12000 : platform === 'Facebook' ? 18000 : platform === 'LinkedIn' ? 5000 : platform === 'YouTube' ? 8000 : 3000;
      return {
        platform,
        months: Array.from({ length: 12 }, (_, i) => ({
          month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
          followers: Math.floor(base + (base * i * 0.04) + Math.random() * (base * 0.05)),
        })),
      };
    });

    const leadSourceCounts = {};
    leads.forEach(l => {
      leadSourceCounts[l.source] = (leadSourceCounts[l.source] || 0) + 1;
    });
    const leadSources = Object.entries(leadSourceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([source, count]) => ({ source, count }));

    const topContent = posts
      .sort((a, b) => (b.likes + b.shares + b.comments) - (a.likes + a.shares + a.comments))
      .slice(0, 8)
      .map(p => ({
        platform: p.platform,
        type: p.type,
        reach: p.reach,
        likes: p.likes,
        comments: p.comments,
        shares: p.shares,
        engagement: p.engagement,
        caption: p.caption.length > 60 ? p.caption.slice(0, 58) + '...' : p.caption,
      }));

    const monthlyComparison = Array.from({ length: 12 }, (_, i) => {
      const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i];
      return {
        month,
        thisYear: Math.floor(200000 + i * 65000 + Math.random() * 100000),
        lastYear: Math.floor(150000 + i * 40000 + Math.random() * 80000),
      };
    });

    return {
      totalRevenue: Math.floor(totalRevenue * periodMultiplier),
      totalTraffic: Math.floor(totalTraffic * periodMultiplier),
      totalLeads: Math.floor(totalLeads * periodMultiplier),
      totalConversions: Math.floor(totalConversions * periodMultiplier),
      conversionRate: parseFloat(conversionRate),
      roi: parseInt(roi) || 285,
      revenueTrend,
      trafficSources,
      topCampaigns,
      monthlyFollowers,
      leadSources,
      topContent,
      monthlyComparison,
      emailStats: {
        sent: emailCampaigns.reduce((s, e) => s + e.sent, 0),
        opened: emailCampaigns.reduce((s, e) => s + e.opens, 0),
        clicked: emailCampaigns.reduce((s, e) => s + e.clicks, 0),
        avgOpenRate: emailCampaigns.length > 0
          ? (emailCampaigns.reduce((s, e) => s + e.openRate, 0) / emailCampaigns.length).toFixed(1)
          : 0,
      },
    };
  }, [data, periodMultiplier]);

  if (!data || !analyticsData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="skeleton h-7 w-56 mb-2" />
            <div className="skeleton h-4 w-80" />
          </div>
          <div className="skeleton h-10 w-64 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-card-static p-6">
              <div className="skeleton h-4 w-24 mb-3" />
              <div className="skeleton h-8 w-32 mb-3" />
              <div className="skeleton h-3 w-20" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 glass-card-static p-6"><div className="skeleton h-[280px] w-full" /></div>
          <div className="glass-card-static p-6"><div className="skeleton h-[280px] w-full" /></div>
        </div>
      </div>
    );
  }

  const socialColors = ['#E1306C', '#1877F2', '#0A66C2', '#FF0000', '#1DA1F2'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <BarChart3 size={24} className="text-[#2563EB]" />
            Marketing Analytics
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Comprehensive performance insights across all marketing channels
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[var(--color-secondary)]">
            <span className="status-dot active" />
            <span>Live</span>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {PERIOD_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActivePeriod(tab)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-200 ${
                  activePeriod === tab
                    ? 'bg-[#2563EB]/20 text-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Total Revenue" value={analyticsData.totalRevenue} change={18.2} icon={IndianRupee} color="#22C55E" delay={0} />
        <KPICard title="Website Traffic" value={analyticsData.totalTraffic} change={24.5} icon={Eye} color="#2563EB" delay={50} />
        <KPICard title="Leads Generated" value={analyticsData.totalLeads} change={32.1} icon={Users} color="#7C3AED" delay={100} />
        <KPICard title="Conversions" value={analyticsData.totalConversions} change={15.8} icon={Target} color="#F59E0B" delay={150} />
        <KPICard title="Conversion Rate" value={analyticsData.conversionRate} change={2.4} icon={MousePointerClick} color="#3B82F6" delay={200} suffix="%" />
        <KPICard title="ROI" value={analyticsData.roi} change={12.7} icon={TrendingUp} color="#EF4444" delay={250} suffix="%" />
      </div>

      {/* Revenue Trend + Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2" hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Revenue Trend</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Monthly revenue, profit & expenses</p>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> Revenue</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Profit</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /> Expenses</div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData.revenueTrend}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 100000).toFixed(0)}L`} />
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`₹${(v / 1000).toFixed(0)}K`, '']} />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#gradRevenue)" />
                <Area type="monotone" dataKey="profit" stroke="#22C55E" strokeWidth={2} fill="url(#gradProfit)" />
                <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={1.5} fill="url(#gradExpenses)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Traffic Sources</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Lead distribution by channel</p>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.trafficSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {analyticsData.trafficSources.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`${v} leads`, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {analyticsData.trafficSources.map(src => (
              <div key={src.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: src.color }} />
                  <span className="text-[var(--color-text-secondary)] truncate max-w-[120px]">{src.name}</span>
                </div>
                <span className="text-white font-medium">{formatNumber(src.value)}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Campaign Performance + Social Media Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Campaign Performance</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Top 8 campaigns by reach</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> Reach</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" /> Conversions</div>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.topCampaigns} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} width={120} />
                <Tooltip contentStyle={customTooltipStyle} formatter={(v, name) => [formatNumber(v), name === 'reach' ? 'Reach' : 'Conversions']} />
                <Bar dataKey="reach" fill="#2563EB" radius={[0, 4, 4, 0]} barSize={14} opacity={0.85} />
                <Bar dataKey="conversions" fill="#22C55E" radius={[0, 4, 4, 0]} barSize={14} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Social Media Growth</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Followers trend across platforms</p>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-xs">
              {socialPlatforms.map((p, i) => (
                <div key={p} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: socialColors[i] }} />
                  <span className="text-[var(--color-text-muted)]">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData.monthlyFollowers[0].months.map((m, i) => {
                const obj = { month: m.month };
                analyticsData.monthlyFollowers.forEach(pf => {
                  obj[pf.platform] = pf.months[i].followers;
                });
                return obj;
              })}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [formatNumber(v), '']} />
                {socialPlatforms.map((p, i) => (
                  <Line key={p} type="monotone" dataKey={p} stroke={socialColors[i]} strokeWidth={2} dot={{ fill: socialColors[i], r: 2 }} activeDot={{ r: 5 }} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Lead Source Distribution + Monthly Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Lead Source Distribution</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Horizontal breakdown by acquisition channel</p>
            </div>
            <Filter size={16} className="text-[var(--color-text-muted)]" />
          </div>
          <div className="space-y-3">
            {analyticsData.leadSources.map((ls, i) => {
              const maxCount = analyticsData.leadSources[0].count;
              const pct = maxCount > 0 ? (ls.count / maxCount) * 100 : 0;
              const barColors = ['#2563EB', '#22C55E', '#7C3AED', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899', '#14B8A6', '#F97316', '#6366F1'];
              return (
                <div key={ls.source}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[var(--color-text-secondary)] font-medium truncate max-w-[160px]">{ls.source}</span>
                    <span className="text-white font-semibold">{formatNumber(ls.count)}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${barColors[i % barColors.length]}CC, ${barColors[i % barColors.length]})`,
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Monthly Comparison</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">This year vs last year performance</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> 2026</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" /> 2025</div>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.monthlyComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 100000).toFixed(0)}L`} />
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`₹${(v / 1000).toFixed(0)}K`, '']} />
                <Bar dataKey="thisYear" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={14} opacity={0.9} />
                <Bar dataKey="lastYear" fill="#7C3AED" radius={[4, 4, 0, 0]} barSize={14} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Real-Time Metrics */}
      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Activity size={15} className="text-[#22C55E]" />
              Real-Time Metrics
            </h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Live website analytics updating every 2 seconds</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[var(--color-secondary)]">
            <span className="status-dot active" />
            <span>Live</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Sessions', value: liveMetrics.sessions, color: '#2563EB', icon: Activity },
            { label: 'Page Views', value: liveMetrics.pageViews, color: '#22C55E', icon: Eye },
            { label: 'Active Users', value: liveMetrics.activeUsers, color: '#7C3AED', icon: Users },
            { label: 'Bounce Rate', value: liveMetrics.bounceRate, color: '#F59E0B', icon: ArrowDownRight, suffix: '%', isFloat: true },
          ].map((metric, i) => (
            <div
              key={metric.label}
              className="glass-card-static p-4 text-center rounded-xl animate-fadeIn"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: `${metric.color}18`, color: metric.color }}
              >
                <metric.icon size={18} />
              </div>
              <p className="text-[11px] text-[var(--color-text-muted)] mb-1">{metric.label}</p>
              <p className="text-xl font-bold text-white">
                {metric.isFloat ? metric.value : <AnimatedCounter value={metric.value} delay={i * 60} />}
                {metric.suffix || ''}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Top Performing Content Table */}
      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Top Performing Content</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Best content pieces by engagement across all platforms</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">#</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Platform</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Type</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Content</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Reach</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Likes</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Comments</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Shares</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Engagement</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.topContent.map((content, i) => {
                const platColors = { Instagram: '#E1306C', Facebook: '#1877F2', LinkedIn: '#0A66C2', Twitter: '#1DA1F2', YouTube: '#FF0000', Pinterest: '#BD081C', Threads: '#000000', 'Google Business': '#4285F4' };
                const pc = platColors[content.platform] || '#64748B';
                return (
                  <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors">
                    <td className="px-4 py-3 text-[13px] text-[var(--color-text-muted)] font-medium">{i + 1}</td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-semibold px-2 py-1 rounded-lg" style={{ background: `${pc}18`, color: pc }}>
                        {content.platform}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-secondary)]">{content.type}</td>
                    <td className="px-4 py-3 text-[12px] text-white font-medium max-w-[220px] truncate">{content.caption}</td>
                    <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)]">{formatNumber(content.reach)}</td>
                    <td className="px-4 py-3 text-[13px] text-[#2563EB] font-medium">{formatNumber(content.likes)}</td>
                    <td className="px-4 py-3 text-[13px] text-[#22C55E] font-medium">{formatNumber(content.comments)}</td>
                    <td className="px-4 py-3 text-[13px] text-[#7C3AED] font-medium">{formatNumber(content.shares)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22C55E]"
                            style={{ width: `${Math.min(content.engagement * 14, 100)}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-[var(--color-secondary)] font-semibold">{content.engagement}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Email Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Emails Sent', value: analyticsData.emailStats.sent, color: '#2563EB', icon: Activity },
          { label: 'Emails Opened', value: analyticsData.emailStats.opened, color: '#22C55E', icon: Eye },
          { label: 'Links Clicked', value: analyticsData.emailStats.clicked, color: '#7C3AED', icon: MousePointerClick },
          { label: 'Avg Open Rate', value: analyticsData.emailStats.avgOpenRate, color: '#F59E0B', icon: TrendingUp, suffix: '%' },
        ].map((stat, i) => (
          <GlassCard key={stat.label} className="animate-fadeIn" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}>
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${stat.color}18`, color: stat.color }}
              >
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-[11px] text-[var(--color-text-muted)]">{stat.label}</p>
                <p className="text-lg font-bold text-white">
                  {stat.suffix
                    ? `${stat.value}${stat.suffix}`
                    : <AnimatedCounter value={stat.value} delay={i * 60} />
                  }
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
