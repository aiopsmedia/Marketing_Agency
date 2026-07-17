'use client';
import { useState, useEffect, useMemo } from 'react';
import { FileText, Download, Calendar, Filter, BarChart3, TrendingUp, Users, IndianRupee, Target, Eye, Clock, CheckCircle, Send, Plus } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatNumber, formatCurrency, formatDate } from '../../lib/utils';

const REPORT_TABS = ['All', 'Marketing', 'Ads', 'Lead', 'Revenue', 'Campaign', 'Social', 'SEO', 'Email'];

const TYPE_COLOR_MAP = {
  'Marketing Report': { bg: 'rgba(37,99,235,0.12)', text: '#60A5FA', icon: BarChart3 },
  'Ads Report': { bg: 'rgba(124,58,237,0.12)', text: '#A78BFA', icon: Target },
  'Lead Report': { bg: 'rgba(34,197,94,0.12)', text: '#4ADE80', icon: Users },
  'Revenue Report': { bg: 'rgba(245,158,11,0.12)', text: '#FBBF24', icon: IndianRupee },
  'Campaign Report': { bg: 'rgba(236,72,153,0.12)', text: '#F472B6', icon: Send },
  'Social Media Report': { bg: 'rgba(239,68,68,0.12)', text: '#F87171', icon: TrendingUp },
  'SEO Report': { bg: 'rgba(16,185,129,0.12)', text: '#34D399', icon: Target },
  'Email Report': { bg: 'rgba(59,130,246,0.12)', text: '#93C5FD', icon: Send },
  'WhatsApp Report': { bg: 'rgba(34,197,94,0.12)', text: '#22C55E', icon: Send },
  'Client Report': { bg: 'rgba(245,158,11,0.12)', text: '#FCD34D', icon: Users },
};

const STATUS_STYLE = {
  'Completed': { bg: 'rgba(34,197,94,0.12)', text: '#22C55E', dot: 'completed' },
  'In Progress': { bg: 'rgba(37,99,235,0.12)', text: '#60A5FA', dot: 'active' },
  'Scheduled': { bg: 'rgba(245,158,11,0.12)', text: '#FBBF24', dot: 'pending' },
};

const PAGE_SIZE = 15;

function getTabFilter(tab, type) {
  if (tab === 'All') return true;
  const map = {
    Marketing: 'Marketing Report',
    Ads: 'Ads Report',
    Lead: 'Lead Report',
    Revenue: 'Revenue Report',
    Campaign: 'Campaign Report',
    Social: 'Social Media Report',
    SEO: 'SEO Report',
    Email: 'Email Report',
  };
  return type === map[tab];
}

function getReportColor(type) {
  return TYPE_COLOR_MAP[type] || { bg: 'rgba(100,116,139,0.12)', text: '#94A3B8', icon: FileText };
}

export default function ReportsPage() {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [periodFilter, setPeriodFilter] = useState('All');
  const [page, setPage] = useState(0);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminAction, setAdminAction] = useState('');
  const [sortCol, setSortCol] = useState('generatedAt');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const reports = useMemo(() => data?.reports || [], [data]);

  const filteredReports = useMemo(() => {
    let result = [...reports];

    if (activeTab !== 'All') {
      result = result.filter(r => getTabFilter(activeTab, r.type));
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.generatedBy.toLowerCase().includes(q) ||
        r.period.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'All') {
      result = result.filter(r => r.status === statusFilter);
    }

    if (periodFilter !== 'All') {
      result = result.filter(r => r.period === periodFilter);
    }

    if (sortCol) {
      result.sort((a, b) => {
        let va = a[sortCol], vb = b[sortCol];
        if (sortCol === 'generatedAt') {
          va = new Date(va).getTime();
          vb = new Date(vb).getTime();
        }
        const cmp = typeof va === 'number' ? va - vb : String(va || '').localeCompare(String(vb || ''));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }

    return result;
  }, [reports, activeTab, search, statusFilter, periodFilter, sortCol, sortDir]);

  const totalPages = Math.ceil(filteredReports.length / PAGE_SIZE);

  const pagedReports = useMemo(() => {
    return filteredReports.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  }, [filteredReports, page]);

  useEffect(() => { setPage(0); }, [activeTab, search, statusFilter, periodFilter]);

  const kpis = useMemo(() => {
    const total = reports.length;
    const completed = reports.filter(r => r.status === 'Completed').length;
    const inProgress = reports.filter(r => r.status === 'In Progress').length;
    const avgRoi = reports.length > 0
      ? (reports.reduce((s, r) => s + (r.metrics?.roi || 0), 0) / reports.length).toFixed(1)
      : 0;
    const totalRevenue = reports.reduce((s, r) => s + (r.metrics?.revenue || 0), 0);
    const now = new Date();
    const thisMonth = reports.filter(r => {
      const d = new Date(r.generatedAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    return { total, completed, inProgress, thisMonth, avgRoi, totalRevenue };
  }, [reports]);

  const recentReports = useMemo(() => {
    return [...reports]
      .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())
      .slice(0, 6);
  }, [reports]);

  const handleSort = (col) => {
    setSortCol(prev => {
      if (prev === col) {
        setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        return col;
      }
      setSortDir('asc');
      return col;
    });
  };

  const handleAdminAction = (action) => {
    setAdminAction(action);
    setShowAdminModal(true);
  };

  const handleViewReport = (report) => {
    setSelectedReport(report);
  };

  const SortIndicator = ({ col }) => {
    if (sortCol !== col) return <span className="ml-1 text-[10px] text-[var(--color-text-muted)] opacity-40">&#8597;</span>;
    return <span className="ml-1 text-[10px] text-[#60A5FA]">{sortDir === 'asc' ? '&#9650;' : '&#9660;'}</span>;
  };

  if (selectedReport) {
    const color = getReportColor(selectedReport.type);
    const IconComp = color.icon;
    const sc = STATUS_STYLE[selectedReport.status] || STATUS_STYLE['Scheduled'];

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedReport(null)}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all"
            >
              &#8592;
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">{selectedReport.name}</h1>
              <p className="text-sm text-[var(--color-text-muted)]">Report Details & Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => handleAdminAction('share')} className="btn-secondary text-sm flex items-center gap-2">
              <Send size={15} /> Share
            </button>
            <button onClick={() => handleAdminAction('download')} className="btn-primary text-sm flex items-center gap-2">
              <Download size={15} /> Download PDF
            </button>
          </div>
        </div>

        <GlassCard>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: color.bg }}>
              <IconComp size={26} style={{ color: color.text }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">{selectedReport.name}</h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1.5"><Calendar size={13} /> {selectedReport.period}</span>
                <span className="flex items-center gap-1.5"><Clock size={13} /> {formatDate(selectedReport.generatedAt)}</span>
                <span className="flex items-center gap-1.5"><Users size={13} /> {selectedReport.generatedBy}</span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: sc.bg, color: sc.text }}>
                    <StatusDot status={sc.dot} size="xs" /> {selectedReport.status}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-6">
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">Key Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">Impressions</p>
                <p className="text-xl font-bold text-white">{formatNumber(selectedReport.metrics?.impressions || 0)}</p>
              </div>
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">Reach</p>
                <p className="text-xl font-bold text-white">{formatNumber(selectedReport.metrics?.reach || 0)}</p>
              </div>
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">Clicks</p>
                <p className="text-xl font-bold text-white">{formatNumber(selectedReport.metrics?.clicks || 0)}</p>
              </div>
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">Conversions</p>
                <p className="text-xl font-bold text-white">{formatNumber(selectedReport.metrics?.conversions || 0)}</p>
              </div>
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">Revenue</p>
                <p className="text-xl font-bold text-[#FBBF24]">{formatCurrency(selectedReport.metrics?.revenue || 0)}</p>
              </div>
              <div className="glass-card-static p-4 rounded-xl text-center">
                <p className="text-[11px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider">ROI</p>
                <p className="text-xl font-bold text-[#22C55E]">{(selectedReport.metrics?.roi || 0).toFixed(1)}x</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-6 mt-6">
            <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">Performance Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-card-static p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[var(--color-text-muted)]">CTR (Click-Through Rate)</span>
                  <span className="text-sm font-semibold text-white">
                    {selectedReport.metrics?.impressions > 0
                      ? ((selectedReport.metrics.clicks / selectedReport.metrics.impressions) * 100).toFixed(2)
                      : 0}%
                  </span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#60A5FA] transition-all duration-700"
                    style={{ width: `${Math.min((selectedReport.metrics?.clicks / selectedReport.metrics?.impressions) * 100 * 10, 100) || 0}%` }}
                  />
                </div>
              </div>
              <div className="glass-card-static p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[var(--color-text-muted)]">Conversion Rate</span>
                  <span className="text-sm font-semibold text-white">
                    {selectedReport.metrics?.clicks > 0
                      ? ((selectedReport.metrics.conversions / selectedReport.metrics.clicks) * 100).toFixed(2)
                      : 0}%
                  </span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#22C55E] transition-all duration-700"
                    style={{ width: `${Math.min((selectedReport.metrics?.conversions / selectedReport.metrics?.clicks) * 100 * 5, 100) || 0}%` }}
                  />
                </div>
              </div>
              <div className="glass-card-static p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[var(--color-text-muted)]">Cost per Conversion</span>
                  <span className="text-sm font-semibold text-white">
                    {formatCurrency(selectedReport.metrics?.conversions > 0 ? (selectedReport.metrics.revenue / selectedReport.metrics.conversions) : 0)}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#F59E0B] transition-all duration-700"
                    style={{ width: '62%' }}
                  />
                </div>
              </div>
              <div className="glass-card-static p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[var(--color-text-muted)]">Reach Efficiency</span>
                  <span className="text-sm font-semibold text-white">
                    {selectedReport.metrics?.impressions > 0
                      ? ((selectedReport.metrics.reach / selectedReport.metrics.impressions) * 100).toFixed(1)
                      : 0}%
                  </span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8B5CF6] transition-all duration-700"
                    style={{ width: `${Math.min((selectedReport.metrics?.reach / selectedReport.metrics?.impressions) * 100 * 1.5, 100) || 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        <AdminRestrictionModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <FileText size={26} className="text-[#60A5FA]" />
            Reports
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Generate, manage, and export performance reports</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => handleAdminAction('export PDF')} className="btn-secondary text-sm flex items-center gap-2">
            <Download size={15} /> Export PDF
          </button>
          <button onClick={() => handleAdminAction('export Excel')} className="btn-secondary text-sm flex items-center gap-2">
            <Download size={15} /> Export Excel
          </button>
          <button onClick={() => handleAdminAction('generate report')} className="btn-primary text-sm flex items-center gap-2">
            <Plus size={15} /> Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Reports" value={kpis.total} change={12} icon={FileText} color="#60A5FA" delay={0} />
        <KPICard title="Generated This Month" value={kpis.thisMonth} change={8} icon={Calendar} color="#22C55E" delay={80} />
        <KPICard title="Average ROI" value={kpis.avgRoi} change={15} icon={TrendingUp} color="#FBBF24" suffix="x" delay={160} />
        <KPICard title="Total Revenue" value={kpis.totalRevenue} change={22} icon={IndianRupee} color="#A78BFA" prefix="₹" delay={240} />
      </div>

      <GlassCard padding={false}>
        <div className="px-5 pt-4 pb-0 flex flex-wrap gap-1.5">
          {REPORT_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-[#60A5FA]/15 text-[#60A5FA] shadow-[0_0_12px_rgba(96,165,250,0.15)]'
                  : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 mb-5">
          <div className="relative flex-1">
            <FileText size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="text"
              placeholder="Search reports by name, type, or author..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-glass w-full pl-9 pr-4 py-2.5 text-sm"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="input-glass pl-9 pr-8 py-2.5 text-sm appearance-none cursor-pointer min-w-[140px]"
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Scheduled">Scheduled</option>
            </select>
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          </div>
          <div className="relative">
            <select
              value={periodFilter}
              onChange={e => setPeriodFilter(e.target.value)}
              className="input-glass pl-9 pr-8 py-2.5 text-sm appearance-none cursor-pointer min-w-[140px]"
            >
              <option value="All">All Periods</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last Quarter">Last Quarter</option>
              <option value="Custom Range">Custom Range</option>
            </select>
            <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('name')}
                >
                  Report Name <SortIndicator col="name" />
                </th>
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('type')}
                >
                  Type <SortIndicator col="type" />
                </th>
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('period')}
                >
                  Period <SortIndicator col="period" />
                </th>
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('status')}
                >
                  Status <SortIndicator col="status" />
                </th>
                <th className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Revenue</th>
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('generatedBy')}
                >
                  Generated By <SortIndicator col="generatedBy" />
                </th>
                <th
                  className="text-left py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={() => handleSort('generatedAt')}
                >
                  Date <SortIndicator col="generatedAt" />
                </th>
                <th className="text-right py-3 px-4 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pagedReports.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <FileText size={40} className="mx-auto mb-3 text-[var(--color-text-muted)] opacity-30" />
                    <p className="text-[var(--color-text-muted)]">No reports found</p>
                  </td>
                </tr>
              ) : (
                pagedReports.map((report) => {
                  const color = getReportColor(report.type);
                  const sc = STATUS_STYLE[report.status] || STATUS_STYLE['Scheduled'];
                  const IconComp = color.icon;

                  return (
                    <tr
                      key={report.id}
                      className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors group"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: color.bg }}>
                            <IconComp size={16} style={{ color: color.text }} />
                          </div>
                          <span className="font-medium text-white group-hover:text-[#60A5FA] transition-colors truncate max-w-[200px]">{report.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: color.bg, color: color.text }}>
                          {report.type.replace(' Report', '')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[var(--color-text-muted)] text-[13px]">{report.period}</td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: sc.bg, color: sc.text }}>
                          <StatusDot status={sc.dot} size="xs" />
                          {report.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[var(--color-text-muted)] text-[13px]">{formatCurrency(report.metrics?.revenue || 0)}</td>
                      <td className="py-3.5 px-4 text-[var(--color-text-muted)] text-[13px]">{report.generatedBy}</td>
                      <td className="py-3.5 px-4 text-[var(--color-text-muted)] text-[13px]">{formatDate(report.generatedAt)}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleViewReport(report)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#60A5FA] hover:bg-[#60A5FA]/10 transition-all"
                            title="View Report"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            onClick={() => handleAdminAction('download')}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#22C55E] hover:bg-[#22C55E]/10 transition-all"
                            title="Download Report"
                          >
                            <Download size={15} />
                          </button>
                          <button
                            onClick={() => handleAdminAction('share')}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#FBBF24] hover:bg-[#FBBF24]/10 transition-all"
                            title="Share Report"
                          >
                            <Send size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
            <p className="text-xs text-[var(--color-text-muted)]">
              Showing {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, filteredReports.length)} of {filteredReports.length} reports
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm"
              >
                &#8592;
              </button>
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                let pageNum;
                if (totalPages <= 7) {
                  pageNum = i;
                } else if (page < 3) {
                  pageNum = i;
                } else if (page > totalPages - 4) {
                  pageNum = totalPages - 7 + i;
                } else {
                  pageNum = page - 3 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
                      page === pageNum
                        ? 'bg-[#60A5FA]/15 text-[#60A5FA]'
                        : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
              <button
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed text-sm"
              >
                &#8594;
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Reports</h2>
          <span className="text-xs text-[var(--color-text-muted)]">Latest {recentReports.length} generated</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentReports.map((report) => {
            const color = getReportColor(report.type);
            const sc = STATUS_STYLE[report.status] || STATUS_STYLE['Scheduled'];
            const IconComp = color.icon;

            return (
              <GlassCard key={report.id} className="cursor-pointer" onClick={() => handleViewReport(report)}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: color.bg }}>
                    <IconComp size={18} style={{ color: color.text }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-white truncate">{report.name}</h3>
                    <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{report.period}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium flex-shrink-0" style={{ background: sc.bg, color: sc.text }}>
                    <StatusDot status={sc.dot} size="xs" />
                    {report.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                    <p className="text-[10px] text-[var(--color-text-muted)] mb-0.5">Revenue</p>
                    <p className="text-xs font-bold text-white">{formatCurrency(report.metrics?.revenue || 0)}</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                    <p className="text-[10px] text-[var(--color-text-muted)] mb-0.5">ROI</p>
                    <p className="text-xs font-bold text-[#22C55E]">{(report.metrics?.roi || 0).toFixed(1)}x</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-white/[0.03]">
                    <p className="text-[10px] text-[var(--color-text-muted)] mb-0.5">Clicks</p>
                    <p className="text-xs font-bold text-white">{formatNumber(report.metrics?.clicks || 0)}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--color-text-muted)] pt-2 border-t border-white/[0.04]">
                  <span className="flex items-center gap-1"><Users size={11} /> {report.generatedBy}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {formatDate(report.generatedAt)}</span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <AdminRestrictionModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />
    </div>
  );
}
