'use client';
import { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { LayoutDashboard, Megaphone, Share2, Target, TrendingUp, Eye, MousePointerClick, Users, IndianRupee, Activity, ArrowUpRight, Calendar, Clock, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { initData } from '../../lib/store';
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils';

const revenueData = [
  { month: 'Jan', revenue: 420000, expenses: 280000 },
  { month: 'Feb', revenue: 480000, expenses: 310000 },
  { month: 'Mar', revenue: 520000, expenses: 290000 },
  { month: 'Apr', revenue: 610000, expenses: 340000 },
  { month: 'May', revenue: 580000, expenses: 320000 },
  { month: 'Jun', revenue: 720000, expenses: 380000 },
  { month: 'Jul', revenue: 680000, expenses: 350000 },
  { month: 'Aug', revenue: 750000, expenses: 390000 },
  { month: 'Sep', revenue: 820000, expenses: 410000 },
  { month: 'Oct', revenue: 890000, expenses: 430000 },
  { month: 'Nov', revenue: 940000, expenses: 450000 },
  { month: 'Dec', revenue: 1020000, expenses: 480000 },
];

const trafficData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  visitors: Math.floor(2000 + Math.random() * 5000),
  pageViews: Math.floor(5000 + Math.random() * 12000),
}));

const leadsTrendData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  leads: Math.floor(80 + Math.random() * 200),
  converted: Math.floor(20 + Math.random() * 60),
}));

const channelData = [
  { name: 'Meta Ads', value: 35, color: '#2563EB' },
  { name: 'Google Ads', value: 25, color: '#22C55E' },
  { name: 'Organic', value: 20, color: '#7C3AED' },
  { name: 'WhatsApp', value: 12, color: '#F59E0B' },
  { name: 'Email', value: 8, color: '#EF4444' },
];

const campaignPerformance = [
  { name: 'Admissions Push', reach: 45200, conversions: 342, ctr: 4.2 },
  { name: 'Summer Camp', reach: 38400, conversions: 287, ctr: 3.8 },
  { name: 'Brand Awareness', reach: 67800, conversions: 198, ctr: 2.9 },
  { name: 'Webinar Series', reach: 22100, conversions: 456, ctr: 5.1 },
  { name: 'Parent Engagement', reach: 31500, conversions: 321, ctr: 4.5 },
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

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [liveCampaigns, setLiveCampaigns] = useState([]);
  const [liveTimer, setLiveTimer] = useState(0);

  useEffect(() => {
    const d = initData();
    setData(d);
    const active = d.campaigns.filter(c => c.status === 'Active').slice(0, 8);
    setLiveCampaigns(active);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setLiveTimer(v => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setLiveCampaigns(prev => prev.map(c => ({
        ...c,
        reach: c.reach + Math.floor(Math.random() * 50),
        impressions: c.impressions + Math.floor(Math.random() * 100),
        clicks: c.clicks + Math.floor(Math.random() * 5),
      })));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  if (!data) return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="glass-card-static p-6"><div className="skeleton h-4 w-24 mb-3" /><div className="skeleton h-8 w-32 mb-3" /><div className="skeleton h-3 w-20" /></div>
      ))}
    </div>
  );

  const activeCount = data.campaigns.filter(c => c.status === 'Active').length;
  const scheduledPosts = data.posts.filter(p => p.status === 'Scheduled').length;
  const adsRunning = data.ads.filter(a => a.status === 'Active').length;
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalReach = data.campaigns.reduce((s, c) => s + c.reach, 0);
  const totalImpressions = data.campaigns.reduce((s, c) => s + c.impressions, 0);
  const totalClicks = data.campaigns.reduce((s, c) => s + c.clicks, 0);
  const totalConversions = data.campaigns.reduce((s, c) => s + c.conversions, 0);
  const openDeals = data.leads.filter(l => ['Qualified', 'Proposal Sent', 'Negotiation'].includes(l.status)).length;
  const closedDeals = data.leads.filter(l => l.status === 'Closed Won').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Welcome back! Here&apos;s your platform overview.</p>
        </div>
        <div className="flex items-center gap-2 text-[var(--color-text-muted)] text-xs">
          <div className="flex items-center gap-1.5">
            <span className="status-dot active" />
            <span>System Operational</span>
          </div>
          <span className="opacity-30">|</span>
          <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Campaigns" value={data.campaigns.length} change={12} icon={Target} color="#2563EB" delay={0} />
        <KPICard title="Active Campaigns" value={activeCount} change={8} icon={Zap} color="#22C55E" delay={50} />
        <KPICard title="Posts Scheduled" value={scheduledPosts} change={15} icon={Share2} color="#7C3AED" delay={100} />
        <KPICard title="Ads Running" value={adsRunning} change={-3} icon={Megaphone} color="#F59E0B" delay={150} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Monthly Revenue" value={formatCurrency(revenueData[revenueData.length - 1].revenue)} change={18} icon={IndianRupee} color="#22C55E" delay={200} />
        <KPICard title="Total Reach" value={totalReach} change={22} icon={Eye} color="#2563EB" delay={250} />
        <KPICard title="Total Clicks" value={totalClicks} change={9} icon={MousePointerClick} color="#7C3AED" delay={300} />
        <KPICard title="Conversions" value={totalConversions} change={14} icon={Activity} color="#F59E0B" delay={350} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Leads Generated" value={data.leads.length} change={28} icon={Users} color="#2563EB" delay={400} />
        <KPICard title="Open Deals" value={openDeals} change={5} icon={Target} color="#7C3AED" delay={450} />
        <KPICard title="Closed Deals" value={closedDeals} change={22} icon={CheckCircle2} color="#22C55E" delay={500} />
        <KPICard title="Followers" value={24500} change={11} icon={TrendingUp} color="#3B82F6" delay={550} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2" hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Revenue Overview</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Monthly revenue vs expenses</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> Revenue</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" /> Expenses</div>
            </div>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/100000).toFixed(0)}L`} />
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`₹${(v/1000).toFixed(0)}K`, '']} />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#gradRev)" />
                <Area type="monotone" dataKey="expenses" stroke="#7C3AED" strokeWidth={2} fill="url(#gradExp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Lead Sources</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Distribution by channel</p>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={channelData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {channelData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={customTooltipStyle} formatter={(v) => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {channelData.map(ch => (
              <div key={ch.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: ch.color }} />
                  <span className="text-[var(--color-text-secondary)]">{ch.name}</span>
                </div>
                <span className="text-white font-medium">{ch.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard hover={false}>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Daily Traffic</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Visitors and page views this month</p>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Bar dataKey="visitors" fill="#2563EB" radius={[4, 4, 0, 0]} opacity={0.8} />
                <Bar dataKey="pageViews" fill="#7C3AED" radius={[4, 4, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Leads Trend</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Monthly leads and conversions</p>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={leadsTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={customTooltipStyle} />
                <Line type="monotone" dataKey="leads" stroke="#2563EB" strokeWidth={2.5} dot={{ fill: '#2563EB', r: 3 }} />
                <Line type="monotone" dataKey="converted" stroke="#22C55E" strokeWidth={2.5} dot={{ fill: '#22C55E', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <GlassCard className="lg:col-span-3" hover={false}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Live Campaign Status</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Real-time campaign metrics</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-secondary)]">
              <span className="status-dot active" />
              <span>Live</span>
            </div>
          </div>
          <div className="space-y-3">
            {liveCampaigns.map(c => (
              <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-all">
                <StatusDot status="active" />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-white truncate">{c.name}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)]">{c.platform}</p>
                </div>
                <div className="hidden sm:flex items-center gap-6 text-xs">
                  <div className="text-right"><p className="text-white font-medium">{formatNumber(c.reach)}</p><p className="text-[var(--color-text-muted)]">Reach</p></div>
                  <div className="text-right"><p className="text-white font-medium">{formatNumber(c.clicks)}</p><p className="text-[var(--color-text-muted)]">Clicks</p></div>
                  <div className="text-right"><p className="text-[var(--color-secondary)] font-medium">{c.ctr}%</p><p className="text-[var(--color-text-muted)]">CTR</p></div>
                </div>
                <div className="text-xs text-[var(--color-text-muted)]">
                  <Clock size={12} className="inline mr-1" />
                  {Math.floor((Date.now() - new Date(c.startDate).getTime()) / 86400000)}d ago
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2" hover={false}>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Activities</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Latest platform events</p>
          </div>
          <div className="space-y-3">
            {data.recentActivities.slice(0, 10).map((act, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{
                  background: act.type === 'lead' ? 'rgba(34,197,94,0.1)' :
                    act.type === 'campaign' ? 'rgba(37,99,235,0.1)' :
                    act.type === 'post' ? 'rgba(124,58,237,0.1)' :
                    act.type === 'email' ? 'rgba(245,158,11,0.1)' :
                    'rgba(37,99,235,0.1)',
                }}>
                  {act.type === 'lead' ? <Users size={12} className="text-[var(--color-secondary)]" /> :
                   act.type === 'campaign' ? <Target size={12} className="text-[var(--color-primary)]" /> :
                   act.type === 'post' ? <Share2 size={12} className="text-[var(--color-accent)]" /> :
                   <Activity size={12} className="text-[var(--color-primary)]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-[var(--color-text-secondary)] leading-snug">{act.text}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Top Performing Campaigns</h3>
            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">By conversions this month</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Campaign</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Reach</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Conversions</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">CTR</th>
                <th className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] px-4 py-3">Health</th>
              </tr>
            </thead>
            <tbody>
              {campaignPerformance.map((c, i) => (
                <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors">
                  <td className="px-4 py-3 text-[13px] text-white font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)]">{formatNumber(c.reach)}</td>
                  <td className="px-4 py-3 text-[13px] text-[var(--color-secondary)] font-semibold">{c.conversions}</td>
                  <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)]">{c.ctr}%</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-[var(--color-secondary)]" style={{ width: `${c.ctr * 15}%` }} />
                      </div>
                      <span className="text-[11px] text-[var(--color-secondary)]">Healthy</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
