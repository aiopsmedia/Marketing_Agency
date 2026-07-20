'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Globe,
  Eye,
  MousePointerClick,
  Users,
  Plus,
  ExternalLink,
  Filter,
  Layout,
  FileText,
  Settings,
  Code,
  BarChart3,
  TrendingUp,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { AdminRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatNumber, formatDate } from '../../lib/utils';

const TEMPLATES = [
  {
    id: 'modern-education',
    name: 'Modern Education',
    color: '#2563EB',
    description: 'Clean hero section with animated stats and testimonials',
    features: ['Hero Banner', 'Course Grid', 'Testimonials', 'Contact Form'],
    preview: { bg: 'linear-gradient(135deg, #0B0F1A 0%, #1a1f3a 50%, #0d1529 100%)', accent: '#2563EB' },
  },
  {
    id: 'classic-academy',
    name: 'Classic Academy',
    color: '#F59E0B',
    description: 'Traditional layout with warm tones and institutional feel',
    features: ['Photo Gallery', 'Faculty Section', 'Fee Table', 'Enquiry Form'],
    preview: { bg: 'linear-gradient(135deg, #1a1408 0%, #2d2210 50%, #1a1408 100%)', accent: '#F59E0B' },
  },
  {
    id: 'tech-forward',
    name: 'Tech Forward',
    color: '#7C3AED',
    description: 'Cutting-edge design with dark UI and glowing accents',
    features: ['Interactive Demo', 'Feature Comparison', 'Pricing Cards', 'Live Chat'],
    preview: { bg: 'linear-gradient(135deg, #0f0720 0%, #1a0d30 50%, #0f0720 100%)', accent: '#7C3AED' },
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    color: '#22C55E',
    description: 'Whitespace-focused design that highlights content',
    features: ['Single Column', 'Icon Features', 'FAQ Accordion', 'Newsletter Signup'],
    preview: { bg: 'linear-gradient(135deg, #060f0a 0%, #0d1a13 50%, #060f0a 100%)', accent: '#22C55E' },
  },
  {
    id: 'bold-statement',
    name: 'Bold Statement',
    color: '#EF4444',
    description: 'High-impact typography with dramatic visual hierarchy',
    features: ['Full-Screen Video', 'Countdown Timer', 'Social Proof', 'Dual CTA'],
    preview: { bg: 'linear-gradient(135deg, #1a0808 0%, #2d0d0d 50%, #1a0808 100%)', accent: '#EF4444' },
  },
];

const STATUS_MAP = {
  Published: { dot: 'active', color: 'text-[#22C55E]', bg: 'bg-[#22C55E]/10' },
  Draft: { dot: 'pending', color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10' },
  Archived: { dot: 'paused', color: 'text-[#94A3B8]', bg: 'bg-[#94A3B8]/10' },
};

const SEO_FIELDS = [
  { label: 'Meta Title', placeholder: 'Best School in Mumbai | Admissions Open 2026' },
  { label: 'Meta Description', placeholder: 'Discover world-class education with AI-powered learning...' },
  { label: 'OG Title', placeholder: 'Admissions Open at Sunrise Academy 2026-27' },
  { label: 'OG Description', placeholder: 'Give your child the future they deserve with...' },
  { label: 'Keywords', placeholder: 'best school, CBSE, admissions, education, Mumbai' },
  { label: 'Canonical URL', placeholder: 'https://ozoneeducation.io/pages/admission-123' },
];

const LEAD_FORM_FIELDS = [
  { name: 'Full Name', type: 'text', required: true },
  { name: 'Email Address', type: 'email', required: true },
  { name: 'Phone Number', type: 'tel', required: true },
  { name: 'Child\'s Grade', type: 'select', required: true },
  { name: 'City', type: 'text', required: false },
  { name: 'Message', type: 'textarea', required: false },
];

export default function LandingPagesPage() {
  const [data, setData] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [templateFilter, setTemplateFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailTab, setDetailTab] = useState('overview');

  useEffect(() => {
    const d = initData();
    setData(d);
  }, []);

  const pages = useMemo(() => {
    if (!data?.landingPages) return [];
    return data.landingPages;
  }, [data]);

  const filteredPages = useMemo(() => {
    let result = pages;
    if (statusFilter !== 'All') result = result.filter(p => p.status === statusFilter);
    if (templateFilter !== 'All') result = result.filter(p => p.template === templateFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.url.toLowerCase().includes(q));
    }
    return result;
  }, [pages, statusFilter, templateFilter, searchQuery]);

  const totalViews = useMemo(() => pages.reduce((s, p) => s + p.views, 0), [pages]);
  const totalConversions = useMemo(() => pages.reduce((s, p) => s + p.conversions, 0), [pages]);
  const avgConversionRate = useMemo(() => {
    if (!pages.length) return 0;
    return (pages.reduce((s, p) => s + p.conversionRate, 0) / pages.length).toFixed(1);
  }, [pages]);

  const uniqueTemplates = useMemo(() => [...new Set(pages.map(p => p.template))], [pages]);

  const openDetail = (page) => {
    setSelectedPage(page);
    const tpl = TEMPLATES.find(t => t.name === page.template);
    setSelectedTemplate(tpl || TEMPLATES[0]);
    setDetailTab('overview');
    setShowDetailModal(true);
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
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <AdminRestrictionModal open={showCreateModal} onClose={() => setShowCreateModal(false)} />

      {showPreviewModal && selectedPage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowPreviewModal(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" />
          <div className="relative max-w-3xl w-full glass-card-static p-0 animate-scaleIn shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
              <h3 className="text-lg font-semibold text-white">Template Preview</h3>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="p-6">
              <PreviewPlaceholder template={selectedPage.template} page={selectedPage} />
            </div>
          </div>
        </div>
      )}

      {showDetailModal && selectedPage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowDetailModal(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" />
          <div
            className="relative max-w-5xl w-full glass-card-static p-0 animate-scaleIn shadow-2xl max-h-[90vh] flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-white/[0.06] flex-shrink-0">
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedPage.name}</h3>
                <p className="text-[12px] text-[var(--color-text-muted)] mt-0.5">{selectedPage.url}</p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
              </button>
            </div>

            <div className="flex items-center gap-1 px-5 pt-4 flex-shrink-0">
              {['overview', 'seo', 'leads'].map(tab => {
                const icons = { overview: BarChart3, seo: Code, leads: Users };
                const Icon = icons[tab];
                return (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${
                      detailTab === tab
                        ? 'bg-white/[0.08] text-white'
                        : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon size={14} />
                    {tab === 'overview' ? 'Overview' : tab === 'seo' ? 'SEO Settings' : 'Lead Forms'}
                  </button>
                );
              })}
            </div>

            <div className="p-5 overflow-y-auto flex-1 min-h-0">
              {detailTab === 'overview' && <DetailOverview page={selectedPage} onPreview={() => { setShowDetailModal(false); setShowPreviewModal(true); }} />}
              {detailTab === 'seo' && <DetailSEO page={selectedPage} />}
              {detailTab === 'leads' && <DetailLeads page={selectedPage} />}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center">
              <Globe size={20} className="text-[#2563EB]" />
            </span>
            Landing Pages
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Build, manage, and optimize high-converting landing pages</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2 text-[13px]">
            <BarChart3 size={15} /> Analytics
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2 text-[13px]"
          >
            <Plus size={15} /> Create Landing Page
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Pages" value={pages.length} icon={Layout} color="#2563EB" change={8.2} delay={0} />
        <KPICard title="Total Views" value={totalViews} icon={Eye} color="#7C3AED" change={14.6} delay={100} />
        <KPICard title="Total Conversions" value={totalConversions} icon={MousePointerClick} color="#22C55E" change={11.3} delay={200} />
        <KPICard title="Avg. Conversion Rate" value={`${avgConversionRate}%`} suffix="" icon={TrendingUp} color="#F59E0B" change={2.1} delay={300} />
      </div>

      <GlassCard padding={false}>
        <div className="p-4 border-b border-white/[0.04]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1">
              <div className="relative flex-1 max-w-xs">
                <input
                  type="text"
                  placeholder="Search pages..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="input-glass w-full text-[13px] pl-9"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="input-glass text-[12px] py-1.5 px-3"
              >
                <option value="All">All Status</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Archived">Archived</option>
              </select>
              <select
                value={templateFilter}
                onChange={e => setTemplateFilter(e.target.value)}
                className="input-glass text-[12px] py-1.5 px-3"
              >
                <option value="All">All Templates</option>
                {uniqueTemplates.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.04]">
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Page Name</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Template</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Status</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Views</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Conversions</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Conv. Rate</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Leads</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">Last Updated</th>
                <th className="px-4 py-3 text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPages.map((page, i) => {
                const statusCfg = STATUS_MAP[page.status] || STATUS_MAP.Draft;
                const tpl = TEMPLATES.find(t => t.name === page.template);
                const tplColor = tpl?.color || '#94A3B8';
                return (
                  <tr
                    key={page.id}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors cursor-pointer"
                    style={{ animationDelay: `${i * 30}ms` }}
                    onClick={() => openDetail(page)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${tplColor}15` }}>
                          <Layout size={16} style={{ color: tplColor }} />
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold text-white">{page.name}</p>
                          <p className="text-[11px] text-[var(--color-text-muted)] truncate max-w-[200px]">{page.url}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium" style={{ background: `${tplColor}12`, color: tplColor }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: tplColor }} />
                        {page.template}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${statusCfg.color} ${statusCfg.bg}`}>
                        <StatusDot status={statusCfg.dot} size="xs" />
                        {page.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)] font-medium text-right">{formatNumber(page.views)}</td>
                    <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)] font-medium text-right">{formatNumber(page.conversions)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`text-[13px] font-semibold ${page.conversionRate > 8 ? 'text-[#22C55E]' : page.conversionRate > 4 ? 'text-[#F59E0B]' : 'text-[#EF4444]'}`}>
                        {page.conversionRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[13px] text-[var(--color-text-secondary)] font-medium text-right">{formatNumber(page.leads)}</td>
                    <td className="px-4 py-3 text-[12px] text-[var(--color-text-muted)]">{formatDate(page.lastUpdated)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => { setSelectedPage(page); setShowPreviewModal(true); }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#2563EB] hover:bg-[#2563EB]/10 transition-all"
                          title="Preview"
                        >
                          <Eye size={15} />
                        </button>
                        <a
                          href={page.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#22C55E] hover:bg-[#22C55E]/10 transition-all"
                          title="Open URL"
                        >
                          <ExternalLink size={15} />
                        </a>
                        <button
                          onClick={() => openDetail(page)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-[#7C3AED] hover:bg-[#7C3AED]/10 transition-all"
                          title="Settings"
                        >
                          <Settings size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredPages.length === 0 && (
                <tr>
                  <td colSpan="9" className="px-4 py-16 text-center">
                    <Layout size={40} className="mx-auto text-[var(--color-text-muted)] mb-3 opacity-30" />
                    <p className="text-[14px] text-[var(--color-text-secondary)]">No landing pages found</p>
                    <p className="text-[12px] text-[var(--color-text-muted)] mt-1">Try adjusting your filters or create a new page</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between p-4 border-t border-white/[0.04]">
          <span className="text-[12px] text-[var(--color-text-muted)]">Showing {filteredPages.length} of {pages.length} pages</span>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-2 mb-6">
          <Layout size={18} className="text-[#7C3AED]" />
          <h3 className="text-sm font-semibold text-white">Page Templates</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TEMPLATES.map(tpl => {
            const count = pages.filter(p => p.template === tpl.name).length;
            return (
              <button
                key={tpl.id}
                onClick={() => setShowCreateModal(true)}
                className="glass-card-static p-0 overflow-hidden text-left group hover:translate-y-[-2px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-300"
              >
                <div className="h-28 relative overflow-hidden" style={{ background: tpl.preview.bg }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center" style={{ background: `${tpl.color}25` }}>
                        <Layout size={22} style={{ color: tpl.color }} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `${tpl.color}20`, color: tpl.color }}>
                      {count} pages
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: tpl.color }} />
                    <h4 className="text-[13px] font-semibold text-white">{tpl.name}</h4>
                  </div>
                  <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mb-2">{tpl.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {tpl.features.slice(0, 3).map(f => (
                      <span key={f} className="text-[9px] px-1.5 py-0.5 rounded-md bg-white/[0.05] text-[var(--color-text-muted)]">
                        {f}
                      </span>
                    ))}
                    {tpl.features.length > 3 && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-white/[0.05] text-[var(--color-text-muted)]">
                        +{tpl.features.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

function PreviewPlaceholder({ template, page }) {
  const tpl = TEMPLATES.find(t => t.name === template) || TEMPLATES[0];

  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden border border-white/[0.06]" style={{ background: tpl.preview.bg }}>
        <div className="px-8 pt-10 pb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-[11px] font-medium" style={{ background: `${tpl.color}20`, color: tpl.color }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: tpl.color }} />
            {tpl.name}
          </div>
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: `${tpl.color}15` }}>
            <Globe size={28} style={{ color: tpl.color }} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{page.name}</h2>
          <p className="text-[13px] text-[var(--color-text-muted)] mb-6 max-w-md mx-auto">
            Capture leads and drive conversions with a beautifully designed landing page powered by AI optimization.
          </p>

          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-6">
            {[{ l: 'Views', v: formatNumber(page.views) }, { l: 'Leads', v: formatNumber(page.leads) }, { l: 'Conv. Rate', v: `${page.conversionRate}%` }].map(stat => (
              <div key={stat.l} className="glass-card-static p-3 rounded-lg text-center">
                <p className="text-lg font-bold text-white">{stat.v}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">{stat.l}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="px-6 py-2.5 rounded-xl text-[13px] font-semibold text-white" style={{ background: tpl.color }}>
              Apply Now
            </div>
            <div className="px-6 py-2.5 rounded-xl text-[13px] font-semibold border border-white/10 text-white/70">
              Learn More
            </div>
          </div>
        </div>

        <div className="px-8 pb-8">
          <div className="grid grid-cols-2 gap-3">
            {tpl.features.map((f, i) => (
              <div key={f} className="glass-card-static p-3 rounded-lg flex items-center gap-2">
                <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${tpl.color}15` }}>
                  <span className="text-[10px] font-bold" style={{ color: tpl.color }}>{i + 1}</span>
                </div>
                <span className="text-[12px] text-[var(--color-text-secondary)]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-2">
        <div className="text-[12px] text-[var(--color-text-muted)]">
          Created: {formatDate(page.createdAt)} &middot; Last Updated: {formatDate(page.lastUpdated)}
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary text-[12px] flex items-center gap-1.5 px-3 py-1.5">
            <Code size={13} /> Edit Code
          </button>
          <button className="btn-primary text-[12px] flex items-center gap-1.5 px-3 py-1.5">
            <ExternalLink size={13} /> Open Live
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailOverview({ page, onPreview }) {
  const tpl = TEMPLATES.find(t => t.name === page.template) || TEMPLATES[0];
  const statusCfg = STATUS_MAP[page.status] || STATUS_MAP.Draft;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Views', value: formatNumber(page.views), icon: Eye, color: '#2563EB' },
          { label: 'Conversions', value: formatNumber(page.conversions), icon: MousePointerClick, color: '#22C55E' },
          { label: 'Conv. Rate', value: `${page.conversionRate}%`, icon: TrendingUp, color: '#F59E0B' },
          { label: 'Leads', value: formatNumber(page.leads), icon: Users, color: '#7C3AED' },
        ].map(stat => (
          <div key={stat.label} className="glass-card-static p-3 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                <stat.icon size={14} style={{ color: stat.color }} />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium">{stat.label}</span>
            </div>
            <p className="text-xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-card-static p-4 rounded-xl">
          <h4 className="text-[12px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold mb-3">Page Details</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-text-secondary)]">Template</span>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium" style={{ color: tpl.color }}>
                <div className="w-2 h-2 rounded-full" style={{ background: tpl.color }} />
                {page.template}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-text-secondary)]">Status</span>
              <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${statusCfg.color}`}>
                <StatusDot status={statusCfg.dot} size="xs" />
                {page.status}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-text-secondary)]">Created</span>
              <span className="text-[12px] text-white font-medium">{formatDate(page.createdAt)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-text-secondary)]">Last Updated</span>
              <span className="text-[12px] text-white font-medium">{formatDate(page.lastUpdated)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[var(--color-text-secondary)]">URL</span>
              <a href={page.url} target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#2563EB] hover:text-[#3B82F6] font-medium flex items-center gap-1 transition-colors">
                {page.url.replace('https://ozoneeducation.io/pages/', '')}
                <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </div>

        <div className="glass-card-static p-4 rounded-xl">
          <h4 className="text-[12px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold mb-3">Template Features</h4>
          <div className="grid grid-cols-2 gap-2">
            {tpl.features.map((f, i) => (
              <div key={f} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.03]">
                <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: `${tpl.color}15` }}>
                  <span className="text-[9px] font-bold" style={{ color: tpl.color }}>{i + 1}</span>
                </div>
                <span className="text-[11px] text-[var(--color-text-secondary)]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={onPreview} className="btn-secondary flex items-center gap-2 text-[13px]">
          <Eye size={14} /> Preview Page
        </button>
        <a href={page.url} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2 text-[13px]">
          <ExternalLink size={14} /> Open Live URL
        </a>
      </div>
    </div>
  );
}

function DetailSEO({ page }) {
  const [seoData, setSeoData] = useState(() =>
    SEO_FIELDS.reduce((acc, f) => {
      acc[f.label] = f.placeholder;
      return acc;
    }, {})
  );

  return (
    <div className="space-y-4">
      <div className="glass-card-static p-4 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <Code size={16} className="text-[#2563EB]" />
          <h4 className="text-[13px] font-semibold text-white">Search Engine Optimization</h4>
        </div>
        <div className="space-y-4">
          {SEO_FIELDS.map(field => (
            <div key={field.label}>
              <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium mb-1.5 block">{field.label}</label>
              {field.label === 'Meta Description' || field.label === 'OG Description' ? (
                <textarea
                  value={seoData[field.label]}
                  onChange={e => setSeoData(prev => ({ ...prev, [field.label]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="input-glass w-full text-[13px] h-20 resize-none"
                />
              ) : (
                <input
                  type="text"
                  value={seoData[field.label]}
                  onChange={e => setSeoData(prev => ({ ...prev, [field.label]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="input-glass w-full text-[13px]"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card-static p-4 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={16} className="text-[#7C3AED]" />
          <h4 className="text-[13px] font-semibold text-white">SEO Score Preview</h4>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Title Length', status: 'good', detail: '55 characters' },
            { label: 'Meta Description', status: 'good', detail: '155 characters' },
            { label: 'Keyword Density', status: 'warning', detail: '2.1% (aim for 1-2%)' },
            { label: 'Open Graph Tags', status: 'good', detail: 'All present' },
            { label: 'Canonical URL', status: 'good', detail: 'Set correctly' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${item.status === 'good' ? 'bg-[#22C55E]' : item.status === 'warning' ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'}`} />
                <span className="text-[12px] text-[var(--color-text-secondary)]">{item.label}</span>
              </div>
              <span className="text-[11px] text-[var(--color-text-muted)]">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-primary flex items-center gap-2 text-[13px]">
          <FileText size={14} /> Save SEO Settings
        </button>
      </div>
    </div>
  );
}

function DetailLeads({ page }) {
  return (
    <div className="space-y-4">
      <div className="glass-card-static p-4 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-[#22C55E]" />
            <h4 className="text-[13px] font-semibold text-white">Lead Capture Form</h4>
          </div>
          <button className="btn-secondary text-[12px] flex items-center gap-1.5 px-3 py-1.5">
            <Plus size={13} /> Add Field
          </button>
        </div>
        <div className="space-y-2">
          {LEAD_FORM_FIELDS.map((field, i) => (
            <div key={field.name} className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.04]">
              <div className="w-7 h-7 rounded-lg bg-[#22C55E]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] font-bold text-[#22C55E]">{i + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-medium text-white">{field.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/[0.05] text-[var(--color-text-muted)]">{field.type}</span>
                  {field.required && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#EF4444]/10 text-[#EF4444]">Required</span>
                  )}
                </div>
              </div>
              <button className="text-[var(--color-text-muted)] hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card-static p-4 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <Settings size={16} className="text-[#F59E0B]" />
          <h4 className="text-[13px] font-semibold text-white">Form Settings</h4>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Thank You Redirect', value: '/thank-you', type: 'text' },
            { label: 'Email Notification', value: 'admin@ozoneeducation.io', type: 'text' },
            { label: 'Auto-Response Subject', value: 'Thank you for your interest!', type: 'text' },
            { label: 'Spam Protection', value: 'reCAPTCHA v3', type: 'text' },
          ].map(setting => (
            <div key={setting.label} className="flex items-center gap-3">
              <label className="text-[12px] text-[var(--color-text-secondary)] w-44 flex-shrink-0">{setting.label}</label>
              <input
                type={setting.type}
                defaultValue={setting.value}
                className="input-glass flex-1 text-[13px]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card-static p-4 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <MousePointerClick size={16} className="text-[#7C3AED]" />
          <h4 className="text-[13px] font-semibold text-white">Recent Submissions</h4>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#A78BFA] font-medium">{formatNumber(page.leads)} total</span>
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }, (_, i) => {
            const names = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Neha Gupta', 'Vikram Singh'];
            const emails = ['rahul.sharma@gmail.com', 'priya.p@outlook.com', 'amit.kumar@yahoo.com', 'neha.g@gmail.com', 'vikram.s@icloud.com'];
            return (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/[0.04] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#7C3AED]/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-[11px] font-semibold text-[#A78BFA]">{names[i].split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium text-white">{names[i]}</p>
                    <p className="text-[11px] text-[var(--color-text-muted)]">{emails[i]}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[var(--color-text-muted)]">{formatDate(new Date(Date.now() - i * 86400000 * (i + 1)).toISOString())}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-primary flex items-center gap-2 text-[13px]">
          <FileText size={14} /> Save Form Settings
        </button>
      </div>
    </div>
  );
}
