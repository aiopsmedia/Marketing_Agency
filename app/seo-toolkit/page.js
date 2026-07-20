'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Search, TrendingUp, TrendingDown, Target, Globe, Link, AlertTriangle,
  CheckCircle, XCircle, ExternalLink, BarChart3, RefreshCw, ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import GlassCard from '../../components/GlassCard';
import StatusDot from '../../components/StatusDot';
import { initData } from '../../lib/store';
import { formatNumber } from '../../lib/utils';

const subTabs = ['Keywords', 'Competitors', 'Audit', 'Backlinks', 'Performance'];

const customTooltipStyle = {
  background: 'rgba(15, 23, 42, 0.9)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '12px',
  color: 'white',
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
};

const auditIssues = [
  { category: 'Critical', icon: XCircle, color: '#EF4444', issues: [
    'Missing meta descriptions on 12 pages',
    'Broken internal links detected (8 instances)',
    'No XML sitemap found for blog section',
    'Duplicate title tags on 6 pages',
    'SSL certificate expires in 14 days',
  ]},
  { category: 'Warning', icon: AlertTriangle, color: '#F59E0B', issues: [
    'Image alt tags missing on 23 images',
    'Page load time exceeds 3 seconds on 9 pages',
    'Thin content on 5 pages (under 300 words)',
    'Missing schema markup on course pages',
    'Uncompressed images affecting Core Web Vitals',
    'Redirect chain detected on 3 URLs',
  ]},
  { category: 'Info', icon: Search, color: '#3B82F6', issues: [
    'Consider adding FAQ schema to admission page',
    'Blog posts could benefit from internal linking',
    'Social meta tags missing on 4 pages',
    'Open Graph image dimensions not optimal',
  ]},
  { category: 'Passed', icon: CheckCircle, color: '#22C55E', issues: [
    'Robots.txt properly configured',
    'Mobile responsive design verified',
    'Canonical tags implemented correctly',
    'Hreflang tags present for multi-language pages',
    'Structured data validated for organization',
    'Page titles within optimal length (30-60 chars)',
    'HTTPS enforced across all pages',
    'Core Web Vitals passing on homepage',
  ]},
];

const backlinkData = [
  { source: 'edupEDIA.com', url: 'https://edupedia.com/top-schools-india', anchor: 'top schools in India', da: 72, status: 'Active', date: '2026-07-10' },
  { source: 'IndiaEducation.com', url: 'https://indiaeducation.com/reviews', anchor: 'education reviews', da: 65, status: 'Active', date: '2026-07-08' },
  { source: 'SchoolAdvisor.in', url: 'https://schooladvisor.in/dps-mumbai', anchor: 'DPS Mumbai', da: 58, status: 'Active', date: '2026-07-05' },
  { source: 'TopSchools.co.in', url: 'https://topschools.co.in/ranking-2026', anchor: 'best schools ranking', da: 54, status: 'Active', date: '2026-07-02' },
  { source: 'ParentCircle.com', url: 'https://parentcircle.com/education-tips', anchor: 'education tips', da: 49, status: 'Active', date: '2026-06-28' },
  { source: 'EdTechReview.in', url: 'https://edtechreview.in/platforms', anchor: 'digital learning', da: 61, status: 'Active', date: '2026-06-25' },
  { source: 'Career360.com', url: 'https://career360.com/schools', anchor: 'CBSE schools', da: 78, status: 'Active', date: '2026-06-22' },
  { source: 'Shiksha.com', url: 'https://shiksha.com/school-reviews', anchor: 'school reviews', da: 82, status: 'Active', date: '2026-06-18' },
  { source: 'YourStory.com', url: 'https://yourstory.com/edtech-story', anchor: 'edtech innovation', da: 85, status: 'Active', date: '2026-06-14' },
  { source: 'MediaEducation.org', url: 'https://mediaeducation.org/review', anchor: 'quality education', da: 42, status: 'Broken', date: '2026-06-10' },
];

const trafficHistory = [
  { month: 'Feb', traffic: 18400, keywords: 142 },
  { month: 'Mar', traffic: 21200, keywords: 156 },
  { month: 'Apr', traffic: 24800, keywords: 171 },
  { month: 'May', traffic: 28300, keywords: 189 },
  { month: 'Jun', traffic: 32100, keywords: 204 },
  { month: 'Jul', traffic: 35600, keywords: 218 },
];

const rankingDistribution = [
  { range: '#1-3', count: 12 },
  { range: '#4-10', count: 28 },
  { range: '#11-20', count: 45 },
  { range: '#21-50', count: 67 },
  { range: '#51-100', count: 52 },
];

function GaugeChart({ score, size = 180 }) {
  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#22C55E' : score >= 60 ? '#F59E0B' : score >= 40 ? '#F97316' : '#EF4444';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        <path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 8px ${color}66)`, transition: 'stroke-dashoffset 1s ease' }}
        />
        <text
          x={size / 2}
          y={size / 2 - 5}
          textAnchor="middle"
          dominantBaseline="central"
          fill="white"
          fontSize="36"
          fontWeight="800"
          fontFamily="inherit"
        >
          {score}
        </text>
        <text
          x={size / 2}
          y={size / 2 + 22}
          textAnchor="middle"
          dominantBaseline="central"
          fill="rgba(255,255,255,0.4)"
          fontSize="11"
          fontWeight="500"
          fontFamily="inherit"
        >
          /100
        </text>
      </svg>
    </div>
  );
}

function SpeedGauge({ label, score, icon }) {
  const color = score >= 90 ? '#22C55E' : score >= 50 ? '#F59E0B' : '#EF4444';
  const colorName = score >= 90 ? 'Good' : score >= 50 ? 'Needs Work' : 'Poor';
  return (
    <div className="glass-card-static p-4 rounded-xl text-center">
      <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3" style={{ background: `${color}15` }}>
        {icon}
      </div>
      <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold" style={{ color }}>{score}</p>
      <p className="text-[11px] font-medium mt-1" style={{ color }}>{colorName}</p>
    </div>
  );
}

function SparklineIndicator({ trend, position }) {
  const bars = useMemo(() => {
    const data = [];
    for (let i = 0; i < 12; i++) {
      if (trend === 'up') data.push(20 + i * 6 + Math.random() * 10);
      else if (trend === 'down') data.push(80 - i * 6 + Math.random() * 10);
      else data.push(50 + Math.sin(i * 0.8) * 15 + Math.random() * 5);
    }
    return data;
  }, [trend]);

  const max = Math.max(...bars);
  const min = Math.min(...bars);
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-[2px] h-5">
      {bars.map((v, i) => {
        const h = ((v - min) / range) * 18 + 2;
        const color = trend === 'up' ? '#22C55E' : trend === 'down' ? '#EF4444' : '#3B82F6';
        return (
          <div
            key={i}
            className="w-[3px] rounded-full transition-all"
            style={{ height: `${h}px`, background: `${color}${i < 6 ? '40' : 'CC'}` }}
          />
        );
      })}
    </div>
  );
}

function DifficultyBar({ value }) {
  const color = value <= 30 ? '#22C55E' : value <= 50 ? '#3B82F6' : value <= 70 ? '#F59E0B' : '#EF4444';
  const label = value <= 30 ? 'Easy' : value <= 50 ? 'Medium' : value <= 70 ? 'Hard' : 'Very Hard';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="text-[10px] font-medium" style={{ color }}>{label}</span>
    </div>
  );
}

export default function SEOToolkitPage() {
  const [data, setData] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('Keywords');
  const [searchTerm, setSearchTerm] = useState('');
  const [lastScan, setLastScan] = useState(null);

  useEffect(() => {
    const d = initData();
    setData(d);
    setLastScan(new Date().toISOString());
  }, []);

  const seo = useMemo(() => data?.seo || { keywords: [], competitors: [] }, [data]);

  const filteredKeywords = useMemo(() => {
    if (!searchTerm) return seo.keywords;
    return seo.keywords.filter(k => k.keyword.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [seo.keywords, searchTerm]);

  const avgPosition = useMemo(() => {
    if (!seo.keywords.length) return 0;
    return (seo.keywords.reduce((s, k) => s + k.position, 0) / seo.keywords.length).toFixed(1);
  }, [seo.keywords]);

  const totalVolume = useMemo(() => seo.keywords.reduce((s, k) => s + k.volume, 0), [seo.keywords]);

  const domainAuthority = useMemo(() => {
    if (!seo.competitors.length) return 52;
    return Math.min(Math.max(...seo.competitors.map(c => c.da)) - 5 + Math.floor(Math.random() * 10), 100);
  }, [seo.competitors]);

  const organicTraffic = useMemo(() => Math.floor(totalVolume * 0.12 + 3200 + Math.random() * 5000), [totalVolume]);

  const auditScore = useMemo(() => {
    const critical = auditIssues[0].issues.length;
    const warnings = auditIssues[1].issues.length;
    const passed = auditIssues[3].issues.length;
    return Math.min(100, Math.max(0, 60 + passed * 5 - critical * 8 - warnings * 3));
  }, []);

  const totalBacklinks = useMemo(() => 18427 + Math.floor(Math.random() * 2000), []);
  const referringDomains = useMemo(() => 342 + Math.floor(Math.random() * 80), []);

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
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center">
              <Search size={20} className="text-[#22C55E]" />
            </span>
            SEO Toolkit
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Track rankings, audit site health, analyze competitors & backlinks</p>
        </div>
        <div className="flex items-center gap-2">
          {lastScan && (
            <span className="text-[11px] text-[var(--color-text-muted)] flex items-center gap-1">
              <StatusDot status="active" size="xs" />
              Last scan: {new Date(lastScan).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
          <button className="btn-secondary flex items-center gap-2 text-[13px]">
            <RefreshCw size={15} /> Re-scan
          </button>
        </div>
      </div>

      <GlassCard padding={false}>
        <div className="flex items-center gap-1 px-4 pt-4 overflow-x-auto scrollbar-none">
          {subTabs.map(tab => {
            const icons = { Keywords: Search, Competitors: Target, Audit: BarChart3, Backlinks: Link, Performance: TrendingUp };
            const Icon = icons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all ${
                  activeSubTab === tab
                    ? 'bg-[#22C55E]/15 text-[#22C55E] shadow-[0_0_12px_rgba(34,197,94,0.1)]'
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Domain Authority', value: domainAuthority, icon: Globe, color: '#22C55E', change: '+3', up: true, suffix: '/100' },
          { label: 'Organic Traffic', value: formatNumber(organicTraffic), icon: TrendingUp, color: '#3B82F6', change: '+18.4%', up: true },
          { label: 'Avg. Position', value: avgPosition, icon: Target, color: '#7C3AED', change: '-2.1', up: true },
          { label: 'Total Backlinks', value: formatNumber(totalBacklinks), icon: Link, color: '#F59E0B', change: '+324', up: true },
        ].map((stat, i) => (
          <GlassCard key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {stat.value}{stat.suffix || ''}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {stat.up ? <ArrowUpRight size={12} className="text-[#22C55E]" /> : <ArrowDownRight size={12} className="text-[#EF4444]" />}
                  <span className={`text-[11px] font-medium ${stat.up ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>{stat.change}</span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">vs last month</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                <stat.icon size={18} style={{ color: stat.color }} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {activeSubTab === 'Keywords' && (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
            <GlassCard padding={false}>
              <div className="flex items-center justify-between p-4 border-b border-white/[0.04]">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Search size={16} className="text-[#22C55E]" />
                  Keyword Rankings
                  <span className="text-[11px] text-[var(--color-text-muted)] font-normal ml-1">({filteredKeywords.length} keywords)</span>
                </h3>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder="Filter keywords..."
                    className="input-glass text-[12px] py-1.5 pl-8 pr-3 w-52"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/[0.04]">
                      <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Keyword</th>
                      <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Position</th>
                      <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Volume</th>
                      <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Difficulty</th>
                      <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredKeywords.map((kw, i) => (
                      <tr
                        key={i}
                        className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-4 py-3">
                          <span className="text-[13px] text-white font-medium">{kw.keyword}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="inline-flex items-center gap-1.5">
                            <span className={`text-[13px] font-bold ${kw.position <= 3 ? 'text-[#22C55E]' : kw.position <= 10 ? 'text-white' : 'text-[#F59E0B]'}`}>
                              #{kw.position}
                            </span>
                            {kw.trend === 'up' && <TrendingUp size={12} className="text-[#22C55E]" />}
                            {kw.trend === 'down' && <TrendingDown size={12} className="text-[#EF4444]" />}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-[13px] text-[var(--color-text-secondary)] font-medium">{formatNumber(kw.volume)}</span>
                        </td>
                        <td className="px-4 py-3">
                          <DifficultyBar value={kw.difficulty} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center">
                            <SparklineIndicator trend={kw.trend} position={kw.position} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>

          <div className="xl:col-span-1 space-y-4">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Globe size={16} className="text-[#22C55E]" />
                Domain Overview
              </h3>
              <div className="space-y-4">
                <div className="glass-card-static p-4 rounded-xl text-center">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2">Domain Authority</p>
                  <p className="text-4xl font-bold text-[#22C55E]">{domainAuthority}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-1">out of 100</p>
                  <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden mt-3">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${domainAuthority}%`,
                        background: domainAuthority >= 70 ? 'linear-gradient(90deg, #22C55E, #22C55E)' : domainAuthority >= 40 ? 'linear-gradient(90deg, #F59E0B, #F59E0B)' : 'linear-gradient(90deg, #EF4444, #EF4444)',
                      }}
                    />
                  </div>
                </div>
                <div className="glass-card-static p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] text-[var(--color-text-muted)]">Organic Traffic</span>
                    <TrendingUp size={13} className="text-[#22C55E]" />
                  </div>
                  <p className="text-xl font-bold text-white">{formatNumber(organicTraffic)}</p>
                  <p className="text-[11px] text-[#22C55E] mt-1">+18.4% this month</p>
                </div>
                <div className="glass-card-static p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] text-[var(--color-text-muted)]">Total Keywords</span>
                    <BarChart3 size={13} className="text-[#3B82F6]" />
                  </div>
                  <p className="text-xl font-bold text-white">{seo.keywords.length * 14 + 52}</p>
                  <p className="text-[11px] text-[#3B82F6] mt-1">+{12 + Math.floor(Math.random() * 8)} new this week</p>
                </div>
                <div className="glass-card-static p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] text-[var(--color-text-muted)]">Total Search Volume</span>
                    <Search size={13} className="text-[#7C3AED]" />
                  </div>
                  <p className="text-xl font-bold text-white">{formatNumber(totalVolume)}</p>
                  <p className="text-[11px] text-[#7C3AED] mt-1">across {seo.keywords.length} tracked keywords</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <AlertTriangle size={16} className="text-[#F59E0B]" />
                Quick Actions
              </h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all text-[12px] text-[var(--color-text-secondary)] flex items-center gap-2">
                  <Target size={14} className="text-[#22C55E]" />
                  Find keyword gaps vs competitors
                </button>
                <button className="w-full text-left px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all text-[12px] text-[var(--color-text-secondary)] flex items-center gap-2">
                  <BarChart3 size={14} className="text-[#3B82F6]" />
                  Run full site audit
                </button>
                <button className="w-full text-left px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all text-[12px] text-[var(--color-text-secondary)] flex items-center gap-2">
                  <Link size={14} className="text-[#7C3AED]" />
                  Analyze backlink profile
                </button>
                <button className="w-full text-left px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-all text-[12px] text-[var(--color-text-secondary)] flex items-center gap-2">
                  <Globe size={14} className="text-[#F59E0B]" />
                  Compare competitor domains
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Competitors' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {seo.competitors.map((comp, i) => (
              <GlassCard key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.06] flex items-center justify-center">
                      <Globe size={18} className="text-[var(--color-text-secondary)]" />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-semibold text-white flex items-center gap-2">
                        {comp.name}
                        <ExternalLink size={12} className="text-[var(--color-text-muted)]" />
                      </h4>
                      <p className="text-[11px] text-[var(--color-text-muted)]">Competitor #{i + 1}</p>
                    </div>
                  </div>
                  <div className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                    comp.da > domainAuthority
                      ? 'bg-[#EF4444]/10 text-[#EF4444]'
                      : 'bg-[#22C55E]/10 text-[#22C55E]'
                  }`}>
                    {comp.da > domainAuthority ? 'Ahead' : 'Behind'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: 'Domain Authority', value: comp.da, max: 100, color: '#22C55E' },
                    { label: 'Page Authority', value: comp.pa, max: 100, color: '#3B82F6' },
                    { label: 'Backlinks', value: formatNumber(comp.backlinks), max: null, color: '#7C3AED' },
                    { label: 'Monthly Traffic', value: formatNumber(comp.traffic), max: null, color: '#F59E0B' },
                  ].map((m, j) => (
                    <div key={j} className="glass-card-static p-3 rounded-lg">
                      <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-1">{m.label}</p>
                      <p className="text-lg font-bold text-white">{m.value}{m.max ? '' : ''}</p>
                      {m.max && (
                        <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden mt-2">
                          <div className="h-full rounded-full" style={{ width: `${m.value}%`, background: m.color }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-[var(--color-text-muted)]">DA Comparison</span>
                    <span className="text-[11px] text-white font-medium">You: {domainAuthority} vs {comp.name}: {comp.da}</span>
                  </div>
                  <div className="relative h-5 rounded-full bg-white/[0.04] overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-[#22C55E]/60"
                      style={{ width: `${(domainAuthority / Math.max(domainAuthority, comp.da)) * 50}%` }}
                    />
                    <div
                      className="absolute right-0 top-0 h-full rounded-full bg-[#EF4444]/60"
                      style={{ width: `${(comp.da / Math.max(domainAuthority, comp.da)) * 50}%` }}
                    />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 size={16} className="text-[#3B82F6]" />
              Competitor Comparison Matrix
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Domain</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">DA</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">PA</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Backlinks</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Traffic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/[0.04] bg-[#22C55E]/[0.04]">
                    <td className="px-4 py-3">
                      <span className="text-[13px] text-[#22C55E] font-semibold flex items-center gap-2">
                        <StatusDot status="active" size="sm" />
                        ozoneeducation.io (You)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-bold">{domainAuthority}</span></td>
                    <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{domainAuthority - 5}</span></td>
                    <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{formatNumber(totalBacklinks)}</span></td>
                    <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{formatNumber(organicTraffic)}</span></td>
                  </tr>
                  {seo.competitors.map((comp, i) => (
                    <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-white font-medium">{comp.name}</span>
                      </td>
                      <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{comp.da}</span></td>
                      <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{comp.pa}</span></td>
                      <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{formatNumber(comp.backlinks)}</span></td>
                      <td className="px-4 py-3 text-center"><span className="text-[13px] text-white font-medium">{formatNumber(comp.traffic)}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {activeSubTab === 'Audit' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <GlassCard className="flex flex-col items-center">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Target size={16} className="text-[#22C55E]" />
                SEO Health Score
              </h3>
              <GaugeChart score={auditScore} size={200} />
              <div className="grid grid-cols-4 gap-2 w-full mt-4">
                {auditIssues.map(cat => {
                  const CatIcon = cat.icon;
                  return (
                    <div key={cat.category} className="glass-card-static p-2.5 rounded-lg text-center">
                      <CatIcon size={16} className="mx-auto mb-1" style={{ color: cat.color }} />
                      <p className="text-lg font-bold text-white">{cat.issues.length}</p>
                      <p className="text-[9px] uppercase tracking-wider font-medium" style={{ color: cat.color }}>{cat.category}</p>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 size={16} className="text-[#3B82F6]" />
                Page Speed Scores
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <SpeedGauge label="Mobile" score={67} icon={<Globe size={22} className="text-[#F59E0B]" />} />
                <SpeedGauge label="Desktop" score={94} icon={<Globe size={22} className="text-[#22C55E]" />} />
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Largest Contentful Paint', mobile: '3.2s', desktop: '0.8s', status: 'mobile' },
                  { label: 'First Input Delay', mobile: '45ms', desktop: '12ms', status: 'mobile' },
                  { label: 'Cumulative Layout Shift', mobile: '0.12', desktop: '0.03', status: 'desktop' },
                  { label: 'Time to First Byte', mobile: '1.1s', desktop: '0.3s', status: 'mobile' },
                ].map((metric, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                    <span className="text-[11px] text-[var(--color-text-muted)]">{metric.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[var(--color-text-secondary)] font-medium">{metric.mobile}</span>
                      <span className="text-[11px] text-[var(--color-text-muted)]">/</span>
                      <span className="text-[11px] text-white font-medium">{metric.desktop}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-3 text-[10px] text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[var(--color-text-muted)]" /> Mobile</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white" /> Desktop</span>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Globe size={16} className="text-[#7C3AED]" />
                Crawl Summary
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Pages Crawled', value: '248', icon: Search, color: '#22C55E' },
                  { label: 'Pages Indexed', value: '212', icon: CheckCircle, color: '#3B82F6' },
                  { label: 'Errors Found', value: '19', icon: XCircle, color: '#EF4444' },
                  { label: 'Warnings', value: '23', icon: AlertTriangle, color: '#F59E0B' },
                  { label: 'Avg. Load Time', value: '2.4s', icon: BarChart3, color: '#7C3AED' },
                  { label: 'Mobile Usability', value: '92%', icon: Globe, color: '#22C55E' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                    <div className="flex items-center gap-2">
                      <item.icon size={14} style={{ color: item.color }} />
                      <span className="text-[12px] text-[var(--color-text-secondary)]">{item.label}</span>
                    </div>
                    <span className="text-[13px] text-white font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {auditIssues.slice(0, 2).map((cat, ci) => {
              const CatIcon = cat.icon;
              return (
                <GlassCard key={ci}>
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <CatIcon size={16} style={{ color: cat.color }} />
                    {cat.category} Issues
                    <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${cat.color}15`, color: cat.color }}>
                      {cat.issues.length}
                    </span>
                  </h3>
                  <div className="space-y-2">
                    {cat.issues.map((issue, ii) => (
                      <div key={ii} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <CatIcon size={13} style={{ color: cat.color }} className="mt-0.5 flex-shrink-0" />
                        <span className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">{issue}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {auditIssues.slice(2).map((cat, ci) => {
              const CatIcon = cat.icon;
              return (
                <GlassCard key={ci}>
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <CatIcon size={16} style={{ color: cat.color }} />
                    {cat.category}
                    <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${cat.color}15`, color: cat.color }}>
                      {cat.issues.length}
                    </span>
                  </h3>
                  <div className="space-y-2">
                    {cat.issues.map((issue, ii) => (
                      <div key={ii} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                        <CatIcon size={13} style={{ color: cat.color }} className="mt-0.5 flex-shrink-0" />
                        <span className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">{issue}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'Backlinks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Total Backlinks', value: formatNumber(totalBacklinks), icon: Link, color: '#22C55E', change: '+324 this month' },
              { label: 'Referring Domains', value: referringDomains, icon: Globe, color: '#3B82F6', change: '+18 new domains' },
              { label: 'Domain Authority', value: domainAuthority, icon: Target, color: '#7C3AED', change: '+3 points' },
            ].map((stat, i) => (
              <GlassCard key={i}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-[11px] text-[#22C55E] mt-1 flex items-center gap-1">
                      <ArrowUpRight size={11} /> {stat.change}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                    <stat.icon size={18} style={{ color: stat.color }} />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Link size={16} className="text-[#22C55E]" />
              Recent Backlinks
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Source</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Anchor Text</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">DA</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Status</th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-center">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {backlinkData.map((bl, i) => (
                    <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Globe size={13} className="text-[var(--color-text-muted)]" />
                          <span className="text-[13px] text-white font-medium">{bl.source}</span>
                          <ExternalLink size={10} className="text-[var(--color-text-muted)]" />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[12px] text-[var(--color-text-secondary)] px-2 py-0.5 rounded bg-white/[0.04] inline-block">{bl.anchor}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-[13px] font-bold ${
                          bl.da >= 70 ? 'text-[#22C55E]' : bl.da >= 50 ? 'text-[#3B82F6]' : 'text-[#F59E0B]'
                        }`}>{bl.da}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                          bl.status === 'Active'
                            ? 'text-[#22C55E] bg-[#22C55E]/10'
                            : 'text-[#EF4444] bg-[#EF4444]/10'
                        }`}>
                          <StatusDot status={bl.status === 'Active' ? 'active' : 'failed'} size="xs" />
                          {bl.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-[12px] text-[var(--color-text-muted)]">
                          {new Date(bl.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Target size={16} className="text-[#3B82F6]" />
                Backlink Quality Distribution
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'High Authority (DA 70+)', count: 38, pct: 15, color: '#22C55E' },
                  { label: 'Medium Authority (DA 40-69)', count: 124, pct: 48, color: '#3B82F6' },
                  { label: 'Low Authority (DA <40)', count: 89, pct: 34, color: '#F59E0B' },
                  { label: 'Toxic/Spam Links', count: 8, pct: 3, color: '#EF4444' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12px] text-[var(--color-text-secondary)]">{item.label}</span>
                      <span className="text-[12px] text-white font-medium">{item.count} ({item.pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${item.pct}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Globe size={16} className="text-[#7C3AED]" />
                Anchor Text Cloud
              </h3>
              <div className="flex flex-wrap gap-2">
                {['top schools', 'CBSE schools', 'best education', 'admission open', 'quality education', 'digital learning', 'school reviews', 'STEM education', 'campus tours', 'education tips', 'school ranking', 'parent portal'].map((anchor, i) => {
                  const sizes = ['text-[14px]', 'text-[12px]', 'text-[13px]', 'text-[11px]', 'text-[12px]', 'text-[14px]', 'text-[11px]', 'text-[13px]', 'text-[12px]', 'text-[11px]', 'text-[14px]', 'text-[12px]'];
                  const colors = ['#22C55E', '#3B82F6', '#7C3AED', '#F59E0B', '#22C55E', '#3B82F6', '#7C3AED', '#F59E0B', '#22C55E', '#3B82F6', '#7C3AED', '#F59E0B'];
                  return (
                    <span
                      key={i}
                      className={`px-3 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] font-medium ${sizes[i]} transition-all hover:bg-white/[0.06] cursor-default`}
                      style={{ color: colors[i] }}
                    >
                      {anchor}
                    </span>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Organic Traffic', value: formatNumber(organicTraffic), change: '+18.4%', up: true, color: '#22C55E' },
              { label: 'Keywords in Top 10', value: 40, change: '+6', up: true, color: '#3B82F6' },
              { label: 'Avg. CTR', value: '3.8%', change: '+0.4%', up: true, color: '#7C3AED' },
              { label: 'Bounce Rate', value: '38.2%', change: '-2.1%', up: true, color: '#F59E0B' },
            ].map((stat, i) => (
              <GlassCard key={i}>
                <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight size={12} className="text-[#22C55E]" />
                  <span className="text-[11px] font-medium text-[#22C55E]">{stat.change}</span>
                  <span className="text-[11px] text-[var(--color-text-muted)]">vs last month</span>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-[#22C55E]" />
                Organic Traffic Over Time
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trafficHistory}>
                    <defs>
                      <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                    <Tooltip contentStyle={customTooltipStyle} formatter={(value) => [formatNumber(value), 'Traffic']} />
                    <Area type="monotone" dataKey="traffic" stroke="#22C55E" strokeWidth={2} fill="url(#trafficGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 size={16} className="text-[#3B82F6]" />
                Keyword Rankings Distribution
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rankingDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="range" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={customTooltipStyle} formatter={(value) => [`${value} keywords`, 'Count']} />
                    <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Target size={16} className="text-[#7C3AED]" />
              Top Performing Keywords
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {seo.keywords.filter(k => k.trend === 'up').slice(0, 6).map((kw, i) => (
                <div key={i} className="glass-card-static p-3 rounded-xl hover:bg-white/[0.04] transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] text-white font-medium truncate max-w-[70%]">{kw.keyword}</span>
                    <span className="text-[13px] text-[#22C55E] font-bold flex items-center gap-1">
                      #{kw.position} <TrendingUp size={11} />
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[var(--color-text-muted)]">
                    <span>Vol: {formatNumber(kw.volume)}</span>
                    <span>Difficulty: {kw.difficulty}</span>
                  </div>
                  <SparklineIndicator trend={kw.trend} position={kw.position} />
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Globe size={16} className="text-[#F59E0B]" />
              Keyword Growth
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficHistory}>
                  <defs>
                    <linearGradient id="keywordsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={customTooltipStyle} formatter={(value) => [`${value} keywords`, 'Indexed Keywords']} />
                  <Area type="monotone" dataKey="keywords" stroke="#7C3AED" strokeWidth={2} fill="url(#keywordsGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
