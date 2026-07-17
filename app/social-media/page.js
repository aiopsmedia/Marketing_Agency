'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Share2, Globe, Camera, Building2, AtSign, Play,
  MessageCircle, FileText, Calendar, BarChart3, Send, Clock,
  Eye, Heart, MessageSquare, Bookmark, TrendingUp, TrendingDown,
  MoreHorizontal, Filter, Search, ChevronLeft, ChevronRight,
  Image, Video, Link2, Type, Layers, Megaphone,
  ThumbsUp, UserCheck, CheckCircle2, AlertCircle, XCircle,
  Hash, Plus, ImagePlus, Smile, MapPin, ArrowUpRight,
  PieChart, BarChart2, Activity, Users, Zap, Target
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import { AdminRestrictionModal } from '../../components/Modal';
import StatusDot from '../../components/StatusDot';
import DataTable from '../../components/DataTable';
import { initData } from '../../lib/store';
import { formatNumber, formatDate } from '../../lib/utils';

const platformConfig = {
  Facebook: { icon: Globe, color: '#1877F2', bg: 'rgba(24,119,242,0.12)' },
  Instagram: { icon: Camera, color: '#E4405F', bg: 'rgba(228,64,95,0.12)' },
  LinkedIn: { icon: Building2, color: '#0A66C2', bg: 'rgba(10,102,194,0.12)' },
  Twitter: { icon: AtSign, color: '#1DA1F2', bg: 'rgba(29,161,242,0.12)' },
  YouTube: { icon: Play, color: '#FF0000', bg: 'rgba(255,0,0,0.12)' },
  Pinterest: { icon: null, color: '#E60023', bg: 'rgba(230,0,35,0.12)' },
  Threads: { icon: null, color: '#000000', bg: 'rgba(255,255,255,0.12)' },
  'Google Business': { icon: Globe, color: '#4285F4', bg: 'rgba(66,133,244,0.12)' },
};

const platforms = ['All', 'Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'Threads', 'Pinterest', 'YouTube', 'Google Business'];
const subTabs = ['Posts', 'Calendar', 'Analytics', 'Comments', 'Messages', 'Approval'];
const postTypes = ['Image', 'Video', 'Carousel', 'Story', 'Reel', 'Text', 'Link'];
const statusConfig = {
  Published: { color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/10', dot: 'active' },
  Scheduled: { color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', dot: 'pending' },
  Draft: { color: 'text-[#94A3B8]', bg: 'bg-[#94A3B8]/10', dot: 'paused' },
  'Pending Approval': { color: 'text-[#A78BFA]', bg: 'bg-[#A78BFA]/10', dot: 'pending' },
  Rejected: { color: 'text-[#EF4444]', bg: 'bg-[#EF4444]/10', dot: 'failed' },
};

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const sampleComments = [
  { id: 'c1', author: 'Rahul Mehta', platform: 'Facebook', text: 'This is exactly what we were looking for! When are the admissions closing?', time: '2 hours ago', status: 'New' },
  { id: 'c2', author: 'Sneha Patel', platform: 'Instagram', text: 'Amazing campus! My daughter would love this.', time: '4 hours ago', status: 'Replied' },
  { id: 'c3', author: 'Vikram Singh', platform: 'LinkedIn', text: 'Impressive faculty credentials. Would love to collaborate.', time: '6 hours ago', status: 'New' },
  { id: 'c4', author: 'Anjali Desai', platform: 'Twitter', text: 'Great initiative! Sharing with all parents in my network.', time: '8 hours ago', status: 'Replied' },
  { id: 'c5', author: 'Karthik Iyer', platform: 'Facebook', text: 'Do you offer scholarships for sports achievements?', time: '12 hours ago', status: 'New' },
  { id: 'c6', author: 'Meera Joshi', platform: 'Instagram', text: 'Love the new robotics lab! When can we visit?', time: '1 day ago', status: 'Replied' },
  { id: 'c7', author: 'Arjun Nair', platform: 'LinkedIn', text: 'The placement statistics are remarkable. Keep it up!', time: '1 day ago', status: 'New' },
  { id: 'c8', author: 'Pooja Sharma', platform: 'Facebook', text: 'My son is studying here and the quality is top-notch.', time: '2 days ago', status: 'Replied' },
];

const sampleMessages = [
  { id: 'm1', sender: 'Priya Kapoor', platform: 'Instagram', preview: 'Hi, I would like to know about the admission process...', time: '30 min ago', unread: true },
  { id: 'm2', sender: 'Sanjay Reddy', platform: 'Facebook', preview: 'Can you share the fee structure for Class 11?', time: '1 hour ago', unread: true },
  { id: 'm3', sender: 'Nisha Agarwal', platform: 'LinkedIn', preview: 'We are interested in a corporate training partnership.', time: '3 hours ago', unread: false },
  { id: 'm4', sender: 'Rajesh Kumar', platform: 'Twitter', preview: 'DM sent regarding the summer camp registration.', time: '5 hours ago', unread: false },
  { id: 'm5', sender: 'Divya Menon', platform: 'Instagram', preview: 'Thank you for the quick response! We will visit this weekend.', time: '8 hours ago', unread: false },
  { id: 'm6', sender: 'Amit Verma', platform: 'Facebook', preview: 'Is there a sibling discount available?', time: '1 day ago', unread: false },
];

function PlatformIcon({ platform, size = 16 }) {
  const cfg = platformConfig[platform] || { color: '#94A3B8', bg: 'rgba(148,163,184,0.12)' };
  if (platform === 'Pinterest') {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size + 8, height: size + 8, borderRadius: 6, background: cfg.bg }}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill={cfg.color}><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
      </span>
    );
  }
  if (platform === 'Threads') {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size + 8, height: size + 8, borderRadius: 6, background: cfg.bg }}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill={cfg.color}><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.432 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.34-.776-.963-1.394-1.813-1.79-.128 2.854-1.19 5.017-3.21 6.21-1.46.862-3.173 1.073-4.884.597-1.688-.473-3.022-1.71-3.674-3.498-.53-1.46-.47-3.144.164-4.607.9-2.089 2.916-3.554 5.452-3.958 1.812-.289 3.536-.212 5.044.221-.082-.855-.35-1.467-.807-1.843-.52-.429-1.277-.642-2.253-.635l-.006.001c-1.635 0-3.007.684-3.36 2.14l-1.952-.31c.547-2.46 2.58-3.775 5.325-3.775h.035c2.1.024 3.74.637 4.887 1.83 1.054 1.1 1.566 2.663 1.52 4.562.947.168 1.758.536 2.414 1.095 1.083.92 1.675 2.279 1.747 4.04.077 2.457-.69 4.633-2.287 6.485C17.852 23.185 15.36 23.977 12.186 24zM12.006 13.636c-.025 1.774.6 3.088 1.86 3.919.874.568 1.922.76 3.028.581.792-.128 1.41-.531 1.839-1.198.534-.823.78-1.985.741-3.455-.014-.086-.03-.17-.045-.255-.078 1.313-.564 2.425-1.446 3.314-.988.994-2.276 1.52-3.756 1.534-.13.001-.26.004-.388.004-1.386 0-2.575-.421-3.434-1.211-.932-.857-1.43-2.035-1.4-3.394.034-1.486.706-2.754 1.872-3.572 1.045-.73 2.322-1.093 3.702-1.072.13.002.26.005.388.01z"/></svg>
      </span>
    );
  }
  const Icon = cfg.icon;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size + 8, height: size + 8, borderRadius: 6, background: cfg.bg }}>
      <Icon size={size} color={cfg.color} />
    </span>
  );
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig.Draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${cfg.color} ${cfg.bg}`}>
      <StatusDot status={cfg.dot} size="xs" />
      {status}
    </span>
  );
}

export default function SocialMediaPage() {
  const [data, setData] = useState(null);
  const [activePlatform, setActivePlatform] = useState('All');
  const [activeSubTab, setActiveSubTab] = useState('Posts');
  const [showRestriction, setShowRestriction] = useState(false);
  const [composerText, setComposerText] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['Facebook', 'Instagram']);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('09:00');
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [commentFilter, setCommentFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const posts = useMemo(() => {
    if (!data?.posts) return [];
    return data.posts.slice(0, 25);
  }, [data]);

  const filteredPosts = useMemo(() => {
    let result = posts;
    if (activePlatform !== 'All') {
      result = result.filter(p => p.platform === activePlatform);
    }
    if (typeFilter !== 'All') {
      result = result.filter(p => p.type === typeFilter);
    }
    if (statusFilter !== 'All') {
      result = result.filter(p => p.status === statusFilter);
    }
    return result;
  }, [posts, activePlatform, typeFilter, statusFilter]);

  const calendarPosts = useMemo(() => {
    if (!posts.length) return [];
    return posts.filter(p => {
      const d = new Date(p.publishedDate || p.scheduledDate);
      return d.getMonth() === calendarMonth && d.getFullYear() === calendarYear;
    });
  }, [posts, calendarMonth, calendarYear]);

  const filteredComments = useMemo(() => {
    if (commentFilter === 'All') return sampleComments;
    return sampleComments.filter(c => c.status === commentFilter);
  }, [commentFilter]);

  const analytics = useMemo(() => {
    const totalReach = posts.reduce((s, p) => s + p.reach, 0);
    const totalImpressions = posts.reduce((s, p) => s + p.impressions, 0);
    const totalLikes = posts.reduce((s, p) => s + p.likes, 0);
    const totalComments = posts.reduce((s, p) => s + p.comments, 0);
    const totalShares = posts.reduce((s, p) => s + p.shares, 0);
    const totalSaves = posts.reduce((s, p) => s + p.saves, 0);
    const avgEngagement = posts.length ? posts.reduce((s, p) => s + p.engagement, 0) / posts.length : 0;
    const published = posts.filter(p => p.status === 'Published').length;
    const scheduled = posts.filter(p => p.status === 'Scheduled').length;
    const drafts = posts.filter(p => p.status === 'Draft').length;
    const pending = posts.filter(p => p.status === 'Pending Approval').length;

    const platformBreakdown = {};
    posts.forEach(p => {
      if (!platformBreakdown[p.platform]) {
        platformBreakdown[p.platform] = { count: 0, reach: 0, engagement: 0, likes: 0, comments: 0 };
      }
      platformBreakdown[p.platform].count++;
      platformBreakdown[p.platform].reach += p.reach;
      platformBreakdown[p.platform].engagement += p.engagement;
      platformBreakdown[p.platform].likes += p.likes;
      platformBreakdown[p.platform].comments += p.comments;
    });

    return { totalReach, totalImpressions, totalLikes, totalComments, totalShares, totalSaves, avgEngagement, published, scheduled, drafts, pending, platformBreakdown };
  }, [posts]);

  const togglePlatform = (p) => {
    setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const renderCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
    const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  };

  const getPostsForDay = (day) => {
    if (!day) return [];
    return calendarPosts.filter(p => {
      const d = new Date(p.publishedDate || p.scheduledDate);
      return d.getDate() === day;
    });
  };

  const postsColumns = [
    {
      key: 'platform',
      label: 'Platform',
      render: (row) => (
        <div className="flex items-center gap-2">
          <PlatformIcon platform={row.platform} size={14} />
          <span className="text-[var(--color-text-secondary)]">{row.platform}</span>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (row) => (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/[0.05] text-[var(--color-text-secondary)]">
          {row.type === 'Image' && <Image size={11} />}
          {row.type === 'Video' && <Video size={11} />}
          {row.type === 'Carousel' && <Layers size={11} />}
          {row.type === 'Story' && <Eye size={11} />}
          {row.type === 'Reel' && <Video size={11} />}
          {row.type === 'Text' && <Type size={11} />}
          {row.type === 'Link' && <Link2 size={11} />}
          {row.type}
        </span>
      ),
    },
    {
      key: 'caption',
      label: 'Caption',
      render: (row) => (
        <div className="max-w-xs">
          <p className="text-[13px] text-[var(--color-text-secondary)] truncate">{row.caption}</p>
          <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5 truncate">{row.hashtags}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'publishedDate',
      label: 'Date',
      render: (row) => (
        <span className="text-[12px] text-[var(--color-text-muted)]">{formatDate(row.publishedDate || row.scheduledDate)}</span>
      ),
    },
    {
      key: 'reach',
      label: 'Reach',
      render: (row) => <span className="text-[13px] text-[var(--color-text-secondary)] font-medium">{formatNumber(row.reach)}</span>,
    },
    {
      key: 'engagement',
      label: 'Engagement',
      render: (row) => (
        <div className="flex items-center gap-1">
          <span className="text-[13px] text-[#22C55E] font-medium">{row.engagement.toFixed(1)}%</span>
          <span className="text-[var(--color-text-muted)] flex items-center gap-0.5 text-[11px]">
            <ThumbsUp size={10} />{formatNumber(row.likes)}
            <MessageSquare size={10} className="ml-1" />{formatNumber(row.comments)}
          </span>
        </div>
      ),
    },
  ];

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
      <AdminRestrictionModal open={showRestriction} onClose={() => setShowRestriction(false)} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center">
              <Share2 size={20} className="text-[#7C3AED]" />
            </span>
            Social Media
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Manage posts, schedule content, and track engagement across all platforms</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2 text-[13px]">
            <BarChart3 size={15} /> Reports
          </button>
          <button
            onClick={() => setShowRestriction(true)}
            className="btn-primary flex items-center gap-2 text-[13px]"
          >
            <Plus size={15} /> New Post
          </button>
        </div>
      </div>

      <GlassCard padding={false}>
        <div className="flex items-center gap-1 px-4 pt-4 overflow-x-auto scrollbar-none">
          {platforms.map(p => {
            const isActive = activePlatform === p;
            return (
              <button
                key={p}
                onClick={() => setActivePlatform(p)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#7C3AED]/15 text-[#A78BFA] shadow-[0_0_12px_rgba(124,58,237,0.1)]'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {p !== 'All' && <PlatformIcon platform={p} size={14} />}
                {p}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-1 px-4 pb-4 pt-2 overflow-x-auto scrollbar-none border-b border-white/[0.04]">
          {subTabs.map(tab => {
            const icons = { Posts: FileText, Calendar: Calendar, Analytics: BarChart3, Comments: MessageCircle, Messages: Send, Approval: CheckCircle2 };
            const Icon = icons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-medium transition-all ${
                  activeSubTab === tab
                    ? 'bg-white/[0.08] text-white'
                    : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon size={13} />
                {tab}
              </button>
            );
          })}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reach', value: formatNumber(analytics.totalReach), icon: Eye, color: '#2563EB', change: '+12.5%', up: true },
          { label: 'Impressions', value: formatNumber(analytics.totalImpressions), icon: Users, color: '#7C3AED', change: '+8.3%', up: true },
          { label: 'Avg. Engagement', value: `${analytics.avgEngagement.toFixed(1)}%`, icon: Activity, color: '#22C55E', change: '+0.7%', up: true },
          { label: 'Total Likes', value: formatNumber(analytics.totalLikes), icon: Heart, color: '#EC4899', change: '+15.2%', up: true },
        ].map((stat, i) => (
          <GlassCard key={i} className="animate-fadeIn" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {stat.up ? <TrendingUp size={12} className="text-[#22C55E]" /> : <TrendingDown size={12} className="text-[#EF4444]" />}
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

      {activeSubTab === 'Posts' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-1">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <ImagePlus size={16} className="text-[#7C3AED]" />
                Post Composer
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Caption</label>
                  <textarea
                    value={composerText}
                    onChange={e => setComposerText(e.target.value)}
                    placeholder="Write your post caption here. Include hashtags and mentions to boost engagement..."
                    className="input-glass w-full h-32 resize-none text-[13px]"
                  />
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[11px] text-[var(--color-text-muted)]">{composerText.length}/2,200 characters</span>
                    <div className="flex items-center gap-2">
                      <button className="text-[var(--color-text-muted)] hover:text-white transition-colors" title="Add emoji"><Smile size={16} /></button>
                      <button className="text-[var(--color-text-muted)] hover:text-white transition-colors" title="Add image"><ImagePlus size={16} /></button>
                      <button className="text-[var(--color-text-muted)] hover:text-white transition-colors" title="Add location"><MapPin size={16} /></button>
                      <button className="text-[var(--color-text-muted)] hover:text-white transition-colors" title="Add hashtag"><Hash size={16} /></button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Platforms</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.keys(platformConfig).map(p => {
                      const isActive = selectedPlatforms.includes(p);
                      return (
                        <button
                          key={p}
                          onClick={() => togglePlatform(p)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium transition-all border ${
                            isActive
                              ? 'border-[#7C3AED]/40 bg-[#7C3AED]/10 text-white'
                              : 'border-white/[0.06] bg-white/[0.02] text-[var(--color-text-muted)] hover:bg-white/[0.05]'
                          }`}
                        >
                          <PlatformIcon platform={p} size={14} />
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Schedule Date</label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={e => setScheduleDate(e.target.value)}
                      className="input-glass w-full text-[13px]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-2 block">Time</label>
                    <input
                      type="time"
                      value={scheduleTime}
                      onChange={e => setScheduleTime(e.target.value)}
                      className="input-glass w-full text-[13px]"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button className="btn-secondary flex-1 flex items-center justify-center gap-2 text-[13px]">
                    <FileText size={14} /> Save Draft
                  </button>
                  <button
                    onClick={() => setShowRestriction(true)}
                    className="btn-primary flex-1 flex items-center justify-center gap-2 text-[13px]"
                  >
                    <Send size={14} /> Publish
                  </button>
                </div>

                <div className="glass-card-static p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={13} className="text-[#F59E0B]" />
                    <span className="text-[11px] font-semibold text-[#F59E0B] uppercase tracking-wider">AI Suggestion</span>
                  </div>
                  <p className="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">
                    Posts with 3-5 hashtags get 30% more engagement. Optimal posting time for your audience is 10:00 AM - 12:00 PM IST on weekdays.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="xl:col-span-2">
            <GlassCard padding={false}>
              <div className="flex items-center justify-between p-4 border-b border-white/[0.04]">
                <h3 className="text-sm font-semibold text-white">Recent Posts</h3>
                <div className="flex items-center gap-2">
                  <select
                    value={typeFilter}
                    onChange={e => setTypeFilter(e.target.value)}
                    className="input-glass text-[12px] py-1.5 px-3"
                  >
                    <option value="All">All Types</option>
                    {postTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="input-glass text-[12px] py-1.5 px-3"
                  >
                    <option value="All">All Status</option>
                    {Object.keys(statusConfig).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <DataTable columns={postsColumns} data={filteredPosts} pageSize={8} searchable={true} />
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Calendar' && (
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => { if (calendarMonth === 0) { setCalendarMonth(11); setCalendarYear(y => y - 1); } else setCalendarMonth(m => m - 1); }}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <h3 className="text-lg font-semibold text-white">{monthNames[calendarMonth]} {calendarYear}</h3>
            <button
              onClick={() => { if (calendarMonth === 11) { setCalendarMonth(0); setCalendarYear(y => y + 1); } else setCalendarMonth(m => m + 1); }}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayLabels.map(d => (
              <div key={d} className="text-center text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold py-2">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {renderCalendarGrid().map((day, i) => {
              const dayPosts = getPostsForDay(day);
              const isToday = day && new Date().getDate() === day && new Date().getMonth() === calendarMonth && new Date().getFullYear() === calendarYear;
              return (
                <div
                  key={i}
                  className={`min-h-[100px] rounded-lg border p-2 transition-all ${
                    day
                      ? isToday
                        ? 'border-[#7C3AED]/40 bg-[#7C3AED]/[0.06]'
                        : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04]'
                      : 'border-transparent bg-transparent'
                  }`}
                >
                  {day && (
                    <>
                      <div className={`text-[12px] font-semibold mb-1 ${isToday ? 'text-[#A78BFA]' : 'text-[var(--color-text-muted)]'}`}>{day}</div>
                      <div className="space-y-0.5">
                        {dayPosts.slice(0, 3).map((p, j) => (
                          <div key={j} className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] truncate">
                            <PlatformIcon platform={p.platform} size={8} />
                            <span className="text-[var(--color-text-secondary)] truncate">{p.type}</span>
                          </div>
                        ))}
                        {dayPosts.length > 3 && (
                          <div className="text-[9px] text-[var(--color-text-muted)] px-1">+{dayPosts.length - 3} more</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 text-[11px] text-[var(--color-text-muted)]">
              <span className="font-medium">Legend:</span>
              {Object.entries(platformConfig).map(([name, cfg]) => (
                <span key={name} className="flex items-center gap-1">
                  <PlatformIcon platform={name} size={10} /> {name}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      )}

      {activeSubTab === 'Analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Comments', value: formatNumber(analytics.totalComments), icon: MessageCircle, color: '#F59E0B' },
              { label: 'Shares', value: formatNumber(analytics.totalShares), icon: Share2, color: '#2563EB' },
              { label: 'Saves', value: formatNumber(analytics.totalSaves), icon: Bookmark, color: '#22C55E' },
              { label: 'Posts', value: posts.length, icon: Megaphone, color: '#7C3AED' },
            ].map((stat, i) => (
              <GlassCard key={i}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                    <stat.icon size={18} style={{ color: stat.color }} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</p>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <PieChart size={16} className="text-[#7C3AED]" />
                Posts by Status
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Published', value: analytics.published, color: '#22C55E' },
                  { label: 'Scheduled', value: analytics.scheduled, color: '#F59E0B' },
                  { label: 'Draft', value: analytics.drafts, color: '#94A3B8' },
                  { label: 'Pending Approval', value: analytics.pending, color: '#A78BFA' },
                ].map(item => {
                  const pct = posts.length ? (item.value / posts.length * 100) : 0;
                  return (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[12px] text-[var(--color-text-secondary)]">{item.label}</span>
                        <span className="text-[12px] text-white font-medium">{item.value} ({pct.toFixed(0)}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: item.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart2 size={16} className="text-[#2563EB]" />
                Platform Performance
              </h3>
              <div className="space-y-3">
                {Object.entries(analytics.platformBreakdown)
                  .sort((a, b) => b[1].reach - a[1].reach)
                  .slice(0, 6)
                  .map(([platform, stats]) => {
                    const maxReach = Math.max(...Object.values(analytics.platformBreakdown).map(s => s.reach));
                    const pct = maxReach ? (stats.reach / maxReach * 100) : 0;
                    const cfg = platformConfig[platform] || { color: '#94A3B8' };
                    return (
                      <div key={platform}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[12px] text-[var(--color-text-secondary)] flex items-center gap-1.5">
                            <PlatformIcon platform={platform} size={12} /> {platform}
                          </span>
                          <span className="text-[12px] text-white font-medium">{formatNumber(stats.reach)} reach</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: cfg.color }} />
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-[10px] text-[var(--color-text-muted)]">{stats.count} posts</span>
                          <span className="text-[10px] text-[var(--color-text-muted)]">{formatNumber(stats.likes)} likes</span>
                          <span className="text-[10px] text-[var(--color-text-muted)]">{stats.engagement.toFixed(1)}% avg engagement</span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Target size={16} className="text-[#EC4899]" />
                Content Type Breakdown
              </h3>
              <div className="space-y-2.5">
                {Object.entries(
                  posts.reduce((acc, p) => { acc[p.type] = (acc[p.type] || 0) + 1; return acc; }, {})
                ).sort((a, b) => b[1] - a[1]).map(([type, count]) => {
                  const pct = posts.length ? (count / posts.length * 100) : 0;
                  const colors = { Image: '#2563EB', Video: '#EF4444', Carousel: '#7C3AED', Story: '#22C55E', Reel: '#EC4899', Text: '#F59E0B', Link: '#14B8A6' };
                  return (
                    <div key={type} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${colors[type] || '#94A3B8'}15` }}>
                        {type === 'Image' && <Image size={14} style={{ color: colors[type] }} />}
                        {type === 'Video' && <Video size={14} style={{ color: colors[type] }} />}
                        {type === 'Carousel' && <Layers size={14} style={{ color: colors[type] }} />}
                        {type === 'Story' && <Eye size={14} style={{ color: colors[type] }} />}
                        {type === 'Reel' && <Video size={14} style={{ color: colors[type] }} />}
                        {type === 'Text' && <Type size={14} style={{ color: colors[type] }} />}
                        {type === 'Link' && <Link2 size={14} style={{ color: colors[type] }} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-[var(--color-text-secondary)]">{type}</span>
                          <span className="text-[12px] text-white font-medium">{count} ({pct.toFixed(0)}%)</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden mt-1">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: colors[type] || '#94A3B8' }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Zap size={16} className="text-[#F59E0B]" />
                Engagement Summary
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Total Likes', value: formatNumber(analytics.totalLikes), icon: Heart, color: '#EC4899' },
                  { label: 'Total Comments', value: formatNumber(analytics.totalComments), icon: MessageCircle, color: '#F59E0B' },
                  { label: 'Total Shares', value: formatNumber(analytics.totalShares), icon: Share2, color: '#2563EB' },
                  { label: 'Total Saves', value: formatNumber(analytics.totalSaves), icon: Bookmark, color: '#22C55E' },
                ].map(item => (
                  <div key={item.label} className="glass-card-static p-3 rounded-lg text-center">
                    <item.icon size={20} style={{ color: item.color }} className="mx-auto mb-1" />
                    <p className="text-lg font-bold text-white">{item.value}</p>
                    <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">Avg. Engagement Rate</span>
                  <span className="text-[14px] text-[#22C55E] font-bold">{analytics.avgEngagement.toFixed(2)}%</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">Total Impressions</span>
                  <span className="text-[14px] text-white font-bold">{formatNumber(analytics.totalImpressions)}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">Cost per Engagement</span>
                  <span className="text-[14px] text-[#F59E0B] font-bold">{'\u20B9'}0.{Math.floor(Math.random() * 9) + 1}</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {activeSubTab === 'Comments' && (
        <GlassCard padding={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.04]">
            <h3 className="text-sm font-semibold text-white">Comments & Replies</h3>
            <div className="flex items-center gap-2">
              {['All', 'New', 'Replied'].map(f => (
                <button
                  key={f}
                  onClick={() => setCommentFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                    commentFilter === f
                      ? 'bg-white/[0.08] text-white'
                      : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {f}
                  {f !== 'All' && (
                    <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full bg-white/[0.06]">
                      {sampleComments.filter(c => c.status === f).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {filteredComments.map(comment => (
              <div key={comment.id} className="flex items-start gap-3 p-4 hover:bg-white/[0.02] transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[13px] font-semibold text-[#A78BFA]">{comment.author.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13px] font-semibold text-white">{comment.author}</span>
                    <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]">
                      <PlatformIcon platform={comment.platform} size={10} /> {comment.platform}
                    </span>
                    <span className="text-[11px] text-[var(--color-text-muted)]">{comment.time}</span>
                    {comment.status === 'New' && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] font-medium">New</span>
                    )}
                  </div>
                  <p className="text-[13px] text-[var(--color-text-secondary)] mt-1 leading-relaxed">{comment.text}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button className="text-[11px] text-[#2563EB] hover:text-[#3B82F6] font-medium transition-colors flex items-center gap-1">
                      <MessageSquare size={11} /> Reply
                    </button>
                    <button className="text-[11px] text-[var(--color-text-muted)] hover:text-white font-medium transition-colors flex items-center gap-1">
                      <ThumbsUp size={11} /> Like
                    </button>
                    <button className="text-[11px] text-[var(--color-text-muted)] hover:text-white font-medium transition-colors flex items-center gap-1">
                      <CheckCircle2 size={11} /> Mark Replied
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {activeSubTab === 'Messages' && (
        <GlassCard padding={false}>
          <div className="flex items-center justify-between p-4 border-b border-white/[0.04]">
            <h3 className="text-sm font-semibold text-white">Direct Messages</h3>
            <span className="text-[11px] text-[var(--color-text-muted)]">{sampleMessages.filter(m => m.unread).length} unread</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {sampleMessages.map(msg => (
              <div key={msg.id} className={`flex items-center gap-3 p-4 hover:bg-white/[0.02] transition-colors cursor-pointer ${msg.unread ? 'bg-white/[0.03]' : ''}`}>
                <div className="w-10 h-10 rounded-full bg-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[13px] font-semibold text-[#60A5FA]">{msg.sender.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[13px] font-semibold ${msg.unread ? 'text-white' : 'text-[var(--color-text-secondary)]'}`}>{msg.sender}</span>
                      <PlatformIcon platform={msg.platform} size={12} />
                    </div>
                    <span className="text-[11px] text-[var(--color-text-muted)]">{msg.time}</span>
                  </div>
                  <p className={`text-[12px] mt-0.5 truncate ${msg.unread ? 'text-[var(--color-text-secondary)]' : 'text-[var(--color-text-muted)]'}`}>{msg.preview}</p>
                </div>
                {msg.unread && <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB] flex-shrink-0" />}
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {activeSubTab === 'Approval' && (
        <div className="space-y-4">
          <GlassCard padding={false}>
            <div className="p-4 border-b border-white/[0.04]">
              <h3 className="text-sm font-semibold text-white">Pending Approval Queue</h3>
              <p className="text-[12px] text-[var(--color-text-muted)] mt-1">Posts requiring administrator review before publishing</p>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {posts.filter(p => p.status === 'Pending Approval' || p.status === 'Draft').slice(0, 10).map(post => (
                <div key={post.id} className="p-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-start gap-3">
                    <PlatformIcon platform={post.platform} size={18} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[13px] font-semibold text-white">{post.platform}</span>
                        <StatusBadge status={post.status} />
                        <span className="text-[11px] text-[var(--color-text-muted)]">{post.type}</span>
                      </div>
                      <p className="text-[13px] text-[var(--color-text-secondary)] mt-1 line-clamp-2">{post.caption}</p>
                      <p className="text-[11px] text-[var(--color-text-muted)] mt-1 truncate">{post.hashtags}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[11px] text-[var(--color-text-muted)]">Assigned to: <span className="text-[var(--color-text-secondary)]">{post.assignedTo}</span></span>
                        <span className="text-[11px] text-[var(--color-text-muted)]">{formatDate(post.scheduledDate || post.publishedDate)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 transition-all flex items-center gap-1">
                        <XCircle size={12} /> Reject
                      </button>
                      <button
                        onClick={() => setShowRestriction(true)}
                        className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/20 transition-all flex items-center gap-1"
                      >
                        <CheckCircle2 size={12} /> Approve
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {posts.filter(p => p.status === 'Pending Approval' || p.status === 'Draft').length === 0 && (
                <div className="p-12 text-center">
                  <CheckCircle2 size={40} className="mx-auto text-[#22C55E] mb-3" />
                  <p className="text-[14px] font-semibold text-white">All caught up!</p>
                  <p className="text-[12px] text-[var(--color-text-muted)] mt-1">No posts pending approval at the moment.</p>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
