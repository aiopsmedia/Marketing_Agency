'use client'

import { useState, useMemo, useEffect } from 'react'
import {
  Building2,
  Users,
  Mail,
  Phone,
  MapPin,
  IndianRupee,
  BarChart3,
  FileText,
  CheckCircle,
  Clock,
  ExternalLink,
  Plus,
  Eye,
  TrendingUp,
  Star,
} from 'lucide-react'
import GlassCard from '../../components/GlassCard'
import KPICard from '../../components/KPICard'
import StatusDot from '../../components/StatusDot'
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { initData } from '../../lib/store'
import { formatCurrency, formatNumber, formatDate } from '../../lib/utils'

const TABS = ['Overview', 'Campaigns', 'Reports', 'Invoices']

const TYPE_COLORS = {
  'School': '#60a5fa',
  'College': '#a78bfa',
  'University': '#f472b6',
  'Coaching': '#34d399',
  'EdTech': '#fbbf24',
  'Institute': '#fb923c',
  'Academy': '#f87171',
  'Tutoring': '#2dd4bf',
}

const generateMonthlyRevenue = (base) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return months.map((m, i) => ({
    month: m,
    revenue: Math.round(base * (0.6 + Math.random() * 0.8) * (1 + i * 0.03)),
  }))
}

const generateClientCampaigns = (count) => {
  const channels = ['Google Ads', 'Meta Ads', 'YouTube', 'SEO', 'Email', 'WhatsApp', 'LinkedIn', 'Content Marketing']
  const statuses = ['Active', 'Paused', 'Completed', 'Scheduled']
  const names = [
    'Brand Awareness Campaign', 'Lead Generation Drive', 'Enrollment Boost',
    'Summer Campaign', 'Festival Offer Push', 'Retargeting Campaign',
    'Social Media Growth', 'Video Marketing Sprint', 'Local SEO Dominance',
    'WhatsApp Broadcast Series', 'Email Drip Campaign', 'Content Authority',
    'Paid Search Optimization', 'Influencer Collaboration', 'Referral Program',
  ]
  return Array.from({ length: count }, (_, i) => ({
    id: `CMP-${1000 + i}`,
    name: names[i % names.length],
    channel: channels[Math.floor(Math.random() * channels.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    budget: Math.round(50000 + Math.random() * 450000),
    spent: Math.round(20000 + Math.random() * 300000),
    impressions: Math.round(100000 + Math.random() * 2000000),
    clicks: Math.round(1000 + Math.random() * 50000),
    leads: Math.round(50 + Math.random() * 2000),
    startDate: new Date(2025, Math.floor(Math.random() * 6), Math.floor(Math.random() * 28) + 1).toISOString(),
    endDate: new Date(2026, Math.floor(Math.random() * 6) + 6, Math.floor(Math.random() * 28) + 1).toISOString(),
  }))
}

const generateInvoices = (count) => {
  const statuses = ['Paid', 'Pending', 'Overdue', 'Draft']
  return Array.from({ length: count }, (_, i) => ({
    id: `INV-${2026}-${String(i + 1).padStart(4, '0')}`,
    amount: Math.round(25000 + Math.random() * 475000),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    date: new Date(2026, Math.floor(Math.random() * 7), Math.floor(Math.random() * 28) + 1).toISOString(),
    dueDate: new Date(2026, Math.floor(Math.random() * 7) + 1, Math.floor(Math.random() * 28) + 1).toISOString(),
  }))
}

export default function ClientsPage() {
  const { clients: rawClients = [] } = initData()
  const [clients, setClients] = useState([])
  const [selectedClient, setSelectedClient] = useState(null)
  const [activeTab, setActiveTab] = useState('Overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const enriched = (rawClients.length > 0 ? rawClients : []).map((c, i) => ({
      ...c,
      id: c.id || `CLI-${1000 + i}`,
      name: c.name || `Client ${i + 1}`,
      contactPerson: c.contactPerson || c.contact_person || 'N/A',
      email: c.email || 'contact@example.com',
      phone: c.phone || '+91-9876543210',
      city: c.city || 'Mumbai',
      type: c.type || ['School', 'College', 'University', 'Coaching', 'EdTech', 'Institute', 'Academy'][i % 7],
      monthlyBudget: c.monthlyBudget || c.budget || Math.round(50000 + Math.random() * 450000),
      totalSpent: c.totalSpent || Math.round(100000 + Math.random() * 2000000),
      activeCampaigns: c.activeCampaigns || Math.floor(1 + Math.random() * 8),
      satisfactionScore: c.satisfactionScore || +(3 + Math.random() * 2).toFixed(1),
      status: c.status || (Math.random() > 0.15 ? 'Active' : 'Inactive'),
      joinDate: c.joinDate || c.joined || new Date(2024, Math.floor(Math.random() * 24), Math.floor(Math.random() * 28) + 1).toISOString(),
      campaigns: generateClientCampaigns(Math.floor(2 + Math.random() * 6)),
      invoices: generateInvoices(Math.floor(2 + Math.random() * 5)),
      monthlyRevenue: generateMonthlyRevenue(Math.round(30000 + Math.random() * 400000)),
      projects: Math.floor(1 + Math.random() * 10),
      completedProjects: Math.floor(1 + Math.random() * 8),
    }))
    setClients(enriched)
    setIsLoaded(true)
  }, [rawClients])

  const filteredClients = useMemo(() => {
    let result = [...clients]
    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.contactPerson.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
      )
    }
    if (filterType !== 'All') result = result.filter(c => c.type === filterType)
    if (filterStatus !== 'All') result = result.filter(c => c.status === filterStatus)
    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'budget') return b.monthlyBudget - a.monthlyBudget
      if (sortBy === 'spent') return b.totalSpent - a.totalSpent
      if (sortBy === 'satisfaction') return b.satisfactionScore - a.satisfactionScore
      return 0
    })
    return result
  }, [clients, searchTerm, filterType, filterStatus, sortBy])

  const kpis = useMemo(() => {
    const active = clients.filter(c => c.status === 'Active')
    const totalRevenue = clients.reduce((s, c) => s + c.monthlyBudget, 0)
    const avgSatisfaction = clients.length > 0
      ? +(clients.reduce((s, c) => s + c.satisfactionScore, 0) / clients.length).toFixed(1)
      : 0
    const activeProjects = clients.reduce((s, c) => s + c.activeCampaigns, 0)
    return [
      {
        label: 'Total Clients',
        value: formatNumber(clients.length),
        change: '+12%',
        trend: 'up',
        icon: <Building2 size={22} />,
        color: '#60a5fa',
      },
      {
        label: 'Active Projects',
        value: formatNumber(activeProjects),
        change: '+8%',
        trend: 'up',
        icon: <FileText size={22} />,
        color: '#a78bfa',
      },
      {
        label: 'Monthly Revenue',
        value: formatCurrency(totalRevenue),
        change: '+18%',
        trend: 'up',
        icon: <IndianRupee size={22} />,
        color: '#34d399',
      },
      {
        label: 'Client Satisfaction',
        value: `${avgSatisfaction}/5.0`,
        change: '+0.3',
        trend: 'up',
        icon: <Star size={22} />,
        color: '#fbbf24',
      },
    ]
  }, [clients])

  const types = useMemo(() => ['All', ...new Set(clients.map(c => c.type))], [clients])
  const statuses = ['All', 'Active', 'Inactive']

  const selectedClientData = clients.find(c => c.id === selectedClient)

  const renderStars = (score) => {
    const full = Math.floor(score)
    const partial = score - full
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < full) {
        stars.push(<Star key={i} size={14} fill="#fbbf24" stroke="#fbbf24" />)
      } else if (i === full && partial > 0) {
        stars.push(
          <span key={i} style={{ position: 'relative', display: 'inline-block', width: 14, height: 14 }}>
            <Star size={14} fill="none" stroke="#374151" style={{ position: 'absolute' }} />
            <span style={{ position: 'absolute', overflow: 'hidden', width: `${partial * 100}%` }}>
              <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
            </span>
          </span>
        )
      } else {
        stars.push(<Star key={i} size={14} fill="none" stroke="#374151" />)
      }
    }
    return <span style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}>{stars}</span>
  }

  if (!isLoaded) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass-card" style={{ padding: '48px 64px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, color: '#e2e8f0' }}>Loading Client Portal...</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', padding: '32px', color: '#e2e8f0' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 700, margin: 0, background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Client Portal
          </h1>
          <p style={{ color: '#94a3b8', margin: '4px 0 0', fontSize: 14 }}>
            Education Gateway - AI-Powered Marketing Automation
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', border: 'none' }}>
            <Plus size={16} />
            Add Client
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </div>

      {/* Client Detail View */}
      {selectedClientData ? (
        <ClientDetailView
          client={selectedClientData}
          onBack={() => { setSelectedClient(null); setActiveTab('Overview'); }}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          renderStars={renderStars}
        />
      ) : (
        <>
          {/* Filters & Search */}
          <div className="glass-card-static" style={{ padding: '16px 20px', marginBottom: 24, borderRadius: 14, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
              <input
                className="input-glass"
                placeholder="Search clients by name, contact, email, city..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '10px 14px 10px 36px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none' }}
              />
              <svg style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none', cursor: 'pointer' }}
            >
              {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
            </select>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none', cursor: 'pointer' }}
            >
              {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none', cursor: 'pointer' }}
            >
              <option value="name">Sort: Name</option>
              <option value="budget">Sort: Budget</option>
              <option value="spent">Sort: Total Spent</option>
              <option value="satisfaction">Sort: Satisfaction</option>
            </select>
            <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 2 }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{ padding: '6px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, background: viewMode === 'grid' ? 'rgba(96,165,250,0.2)' : 'transparent', color: viewMode === 'grid' ? '#60a5fa' : '#64748b' }}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{ padding: '6px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, background: viewMode === 'list' ? 'rgba(96,165,250,0.2)' : 'transparent', color: viewMode === 'list' ? '#60a5fa' : '#64748b' }}
              >
                List
              </button>
            </div>
          </div>

          {/* Results count */}
          <div style={{ marginBottom: 16, fontSize: 13, color: '#64748b' }}>
            Showing {filteredClients.length} of {clients.length} clients
          </div>

          {/* Client Grid */}
          {viewMode === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 20, marginBottom: 40 }}>
              {filteredClients.map((client) => (
                <GlassCard key={client.id} style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s ease', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div onClick={() => { setSelectedClient(client.id); setActiveTab('Overview'); }} style={{ padding: '20px 24px' }}>
                    {/* Top Row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 12,
                          background: `${TYPE_COLORS[client.type] || '#60a5fa'}20`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          border: `1px solid ${TYPE_COLORS[client.type] || '#60a5fa'}40`,
                        }}>
                          <Building2 size={20} style={{ color: TYPE_COLORS[client.type] || '#60a5fa' }} />
                        </div>
                        <div>
                          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#f1f5f9' }}>{client.name}</h3>
                          <span style={{ fontSize: 12, color: '#64748b' }}>{client.type}</span>
                        </div>
                      </div>
                      <StatusDot status={client.status} />
                    </div>

                    {/* Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#94a3b8' }}>
                        <Users size={13} style={{ color: '#60a5fa', flexShrink: 0 }} />
                        {client.contactPerson}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#94a3b8' }}>
                        <Mail size={13} style={{ color: '#a78bfa', flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{client.email}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#94a3b8' }}>
                        <MapPin size={13} style={{ color: '#f472b6', flexShrink: 0 }} />
                        {client.city}
                      </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '12px 0' }} />

                    {/* Stats Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '10px 12px' }}>
                        <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Monthly Budget</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#34d399' }}>{formatCurrency(client.monthlyBudget)}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '10px 12px' }}>
                        <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Total Spent</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#fbbf24' }}>{formatCurrency(client.totalSpent)}</div>
                      </div>
                    </div>

                    {/* Bottom Row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#94a3b8' }}>
                        <BarChart3 size={14} style={{ color: '#a78bfa' }} />
                        <span style={{ fontWeight: 600, color: '#e2e8f0' }}>{client.activeCampaigns}</span> active campaigns
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {renderStars(client.satisfactionScore)}
                        <span style={{ fontSize: 12, color: '#fbbf24', fontWeight: 600 }}>{client.satisfactionScore}</span>
                      </div>
                    </div>
                  </div>

                  {/* View Details Bar */}
                  <div style={{ padding: '10px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'center', gap: 6, alignItems: 'center', fontSize: 13, color: '#60a5fa', fontWeight: 600 }}>
                    <Eye size={14} />
                    View Details
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            /* List View */
            <div style={{ marginBottom: 40 }}>
              <div className="glass-card-static" style={{ borderRadius: 14, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      {['Client', 'Contact', 'City', 'Type', 'Monthly Budget', 'Total Spent', 'Campaigns', 'Rating', 'Status', ''].map(h => (
                        <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClients.map(client => (
                      <tr
                        key={client.id}
                        onClick={() => { setSelectedClient(client.id); setActiveTab('Overview'); }}
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', transition: 'background 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: 10,
                              background: `${TYPE_COLORS[client.type] || '#60a5fa'}20`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              border: `1px solid ${TYPE_COLORS[client.type] || '#60a5fa'}40`,
                            }}>
                              <Building2 size={16} style={{ color: TYPE_COLORS[client.type] || '#60a5fa' }} />
                            </div>
                            <div>
                              <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{client.name}</div>
                              <div style={{ fontSize: 11, color: '#64748b' }}>{client.id}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{client.contactPerson}</td>
                        <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{client.city}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <span style={{ padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 500, background: `${TYPE_COLORS[client.type] || '#60a5fa'}15`, color: TYPE_COLORS[client.type] || '#60a5fa' }}>{client.type}</span>
                        </td>
                        <td style={{ padding: '12px 16px', color: '#34d399', fontWeight: 600 }}>{formatCurrency(client.monthlyBudget)}</td>
                        <td style={{ padding: '12px 16px', color: '#fbbf24', fontWeight: 600 }}>{formatCurrency(client.totalSpent)}</td>
                        <td style={{ padding: '12px 16px', color: '#a78bfa', fontWeight: 600 }}>{client.activeCampaigns}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            {renderStars(client.satisfactionScore)}
                            <span style={{ fontSize: 12, color: '#fbbf24', marginLeft: 4 }}>{client.satisfactionScore}</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px' }}><StatusDot status={client.status} /></td>
                        <td style={{ padding: '12px 16px' }}>
                          <Eye size={16} style={{ color: '#60a5fa', cursor: 'pointer' }} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {filteredClients.length === 0 && (
            <div className="glass-card" style={{ padding: 64, textAlign: 'center' }}>
              <Building2 size={48} style={{ color: '#374151', marginBottom: 16 }} />
              <h3 style={{ color: '#94a3b8', margin: 0, fontSize: 18 }}>No clients found</h3>
              <p style={{ color: '#4b5563', margin: '8px 0 0', fontSize: 14 }}>Try adjusting your search or filters</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function ClientDetailView({ client, onBack, activeTab, setActiveTab, renderStars }) {
  const [campaignSort, setCampaignSort] = useState('status')

  const sortedCampaigns = useMemo(() => {
    const list = [...client.campaigns]
    if (campaignSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    else if (campaignSort === 'budget') list.sort((a, b) => b.budget - a.budget)
    else if (campaignSort === 'status') {
      const order = { Active: 0, Scheduled: 1, Paused: 2, Completed: 3 }
      list.sort((a, b) => (order[a.status] || 0) - (order[b.status] || 0))
    }
    return list
  }, [client.campaigns, campaignSort])

  const campaignStats = useMemo(() => {
    const active = client.campaigns.filter(c => c.status === 'Active').length
    const totalImpressions = client.campaigns.reduce((s, c) => s + c.impressions, 0)
    const totalClicks = client.campaigns.reduce((s, c) => s + c.clicks, 0)
    const totalLeads = client.campaigns.reduce((s, c) => s + c.leads, 0)
    const totalSpent = client.campaigns.reduce((s, c) => s + c.spent, 0)
    const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : 0
    return { active, totalImpressions, totalClicks, totalLeads, totalSpent, ctr }
  }, [client.campaigns])

  return (
    <div>
      {/* Back Button & Client Header */}
      <div style={{ marginBottom: 24 }}>
        <button
          onClick={onBack}
          className="btn-secondary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#94a3b8', marginBottom: 20 }}
        >
          &larr; Back to Clients
        </button>

        <div className="glass-card-static" style={{ padding: '28px 32px', borderRadius: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `${TYPE_COLORS[client.type] || '#60a5fa'}20`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${TYPE_COLORS[client.type] || '#60a5fa'}40`,
            }}>
              <Building2 size={28} style={{ color: TYPE_COLORS[client.type] || '#60a5fa' }} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#f1f5f9' }}>{client.name}</h2>
              <div style={{ display: 'flex', gap: 16, marginTop: 4, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Users size={13} /> {client.contactPerson}
                </span>
                <span style={{ fontSize: 13, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Mail size={13} /> {client.email}
                </span>
                <span style={{ fontSize: 13, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Phone size={13} /> {client.phone}
                </span>
                <span style={{ fontSize: 13, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={13} /> {client.city}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <StatusDot status={client.status} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {renderStars(client.satisfactionScore)}
              <span style={{ fontWeight: 700, color: '#fbbf24', fontSize: 16 }}>{client.satisfactionScore}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
              background: activeTab === tab ? 'rgba(96,165,250,0.15)' : 'transparent',
              color: activeTab === tab ? '#60a5fa' : '#64748b',
              transition: 'all 0.2s',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <OverviewTab client={client} campaignStats={campaignStats} renderStars={renderStars} />
      )}
      {activeTab === 'Campaigns' && (
        <CampaignsTab campaigns={sortedCampaigns} onSort={setCampaignSort} currentSort={campaignSort} />
      )}
      {activeTab === 'Reports' && (
        <ReportsTab client={client} campaignStats={campaignStats} />
      )}
      {activeTab === 'Invoices' && (
        <InvoicesTab invoices={client.invoices} />
      )}
    </div>
  )
}

function OverviewTab({ client, campaignStats, renderStars }) {
  return (
    <div>
      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
        <KPICard label="Monthly Budget" value={formatCurrency(client.monthlyBudget)} icon={<IndianRupee size={20} />} color="#34d399" />
        <KPICard label="Total Spent" value={formatCurrency(client.totalSpent)} icon={<TrendingUp size={20} />} color="#fbbf24" />
        <KPICard label="Active Campaigns" value={String(campaignStats.active)} icon={<BarChart3 size={20} />} color="#a78bfa" />
        <KPICard label="Total Leads" value={formatNumber(campaignStats.totalLeads)} icon={<Users size={20} />} color="#60a5fa" />
        <KPICard label="Total Impressions" value={formatNumber(campaignStats.totalImpressions)} icon={<Eye size={20} />} color="#f472b6" />
        <KPICard label="CTR" value={`${campaignStats.ctr}%`} icon={<BarChart3 size={20} />} color="#2dd4bf" />
      </div>

      {/* Revenue Chart + Client Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 28 }}>
        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Revenue Trend (Monthly)</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={client.monthlyRevenue}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#4b5563" fontSize={12} tickLine={false} />
                <YAxis stroke="#4b5563" fontSize={12} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0', fontSize: 13 }}
                  formatter={(v) => [formatCurrency(v), 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={2} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Client Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: <Building2 size={15} />, label: 'Type', value: client.type, color: TYPE_COLORS[client.type] || '#60a5fa' },
              { icon: <MapPin size={15} />, label: 'Location', value: client.city, color: '#f472b6' },
              { icon: <Users size={15} />, label: 'Contact', value: client.contactPerson, color: '#60a5fa' },
              { icon: <Mail size={15} />, label: 'Email', value: client.email, color: '#a78bfa' },
              { icon: <Phone size={15} />, label: 'Phone', value: client.phone, color: '#34d399' },
              { icon: <IndianRupee size={15} />, label: 'Monthly Budget', value: formatCurrency(client.monthlyBudget), color: '#fbbf24' },
              { icon: <TrendingUp size={15} />, label: 'Total Spent', value: formatCurrency(client.totalSpent), color: '#fb923c' },
              { icon: <Clock size={15} />, label: 'Client Since', value: formatDate(client.joinDate), color: '#94a3b8' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94a3b8', fontSize: 13 }}>
                  <span style={{ color: item.color }}>{item.icon}</span>
                  {item.label}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{item.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Projects & Performance */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {Array.from({ length: Math.min(client.projects, 5) }, (_, i) => {
              const projNames = ['Brand Redesign', 'SEO Overhaul', 'Social Media Strategy', 'Content Marketing', 'Paid Ads Setup', 'Email Automation', 'Video Production', 'Website Revamp', 'Analytics Dashboard', 'Lead Funnel']
              const projStatuses = ['Completed', 'In Progress', 'Planning', 'In Progress', 'Completed']
              const progress = projStatuses[i] === 'Completed' ? 100 : projStatuses[i] === 'In Progress' ? Math.round(30 + Math.random() * 50) : Math.round(Math.random() * 20)
              return (
                <div key={i} style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{projNames[i % projNames.length]}</span>
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 4,
                      background: projStatuses[i] === 'Completed' ? 'rgba(52,211,153,0.15)' : projStatuses[i] === 'In Progress' ? 'rgba(96,165,250,0.15)' : 'rgba(251,191,36,0.15)',
                      color: projStatuses[i] === 'Completed' ? '#34d399' : projStatuses[i] === 'In Progress' ? '#60a5fa' : '#fbbf24',
                    }}>
                      {projStatuses[i]}
                    </span>
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress}%`, borderRadius: 2, background: progress === 100 ? '#34d399' : '#60a5fa', transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>{progress}% complete</div>
                </div>
              )
            })}
          </div>
        </GlassCard>

        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Performance Metrics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Lead Conversion Rate', value: `${(12 + Math.random() * 18).toFixed(1)}%`, color: '#34d399' },
              { label: 'Cost Per Lead', value: formatCurrency(Math.round(200 + Math.random() * 800)), color: '#fbbf24' },
              { label: 'Return on Ad Spend', value: `${(2 + Math.random() * 5).toFixed(1)}x`, color: '#60a5fa' },
              { label: 'Brand Reach', value: formatNumber(Math.round(100000 + Math.random() * 5000000)), color: '#a78bfa' },
              { label: 'Engagement Rate', value: `${(2 + Math.random() * 8).toFixed(1)}%`, color: '#f472b6' },
              { label: 'Email Open Rate', value: `${(15 + Math.random() * 30).toFixed(1)}%`, color: '#2dd4bf' },
              { label: 'Website Traffic', value: formatNumber(Math.round(5000 + Math.random() * 50000)), color: '#fb923c' },
              { label: 'Quality Score (Google)', value: `${(6 + Math.random() * 4).toFixed(1)}/10`, color: '#f87171' },
            ].map((metric, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.03)' }}>
                <span style={{ fontSize: 13, color: '#94a3b8' }}>{metric.label}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: metric.color }}>{metric.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function CampaignsTab({ campaigns, onSort, currentSort }) {
  const [expandedCampaign, setExpandedCampaign] = useState(null)

  const statusColors = {
    Active: '#34d399',
    Paused: '#fbbf24',
    Completed: '#60a5fa',
    Scheduled: '#a78bfa',
  }

  return (
    <div>
      {/* Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24 }}>
        {['Active', 'Paused', 'Completed', 'Scheduled'].map(status => {
          const count = campaigns.filter(c => c.status === status).length
          return (
            <GlassCard key={status} style={{ padding: '16px 18px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: statusColors[status] }}>{count}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{status} Campaigns</div>
            </GlassCard>
          )
        })}
      </div>

      {/* Sort Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: 13, color: '#64748b', alignSelf: 'center' }}>Sort by:</span>
        {['status', 'name', 'budget'].map(s => (
          <button
            key={s}
            onClick={() => onSort(s)}
            style={{
              padding: '5px 14px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.08)',
              background: currentSort === s ? 'rgba(96,165,250,0.15)' : 'rgba(255,255,255,0.03)',
              color: currentSort === s ? '#60a5fa' : '#94a3b8',
              fontSize: 12, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Campaigns Table */}
      <div className="glass-card-static" style={{ borderRadius: 14, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['Campaign', 'Channel', 'Status', 'Budget', 'Spent', 'Impressions', 'Clicks', 'Leads', ''].map(h => (
                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((cmp, i) => (
              <>
                <tr
                  key={cmp.id}
                  onClick={() => setExpandedCampaign(expandedCampaign === cmp.id ? null : cmp.id)}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 16px' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{cmp.name}</div>
                      <div style={{ fontSize: 11, color: '#64748b' }}>{cmp.id}</div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#a78bfa', fontWeight: 500 }}>{cmp.channel}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                      background: `${statusColors[cmp.status]}15`, color: statusColors[cmp.status],
                    }}>
                      {cmp.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#34d399', fontWeight: 600 }}>{formatCurrency(cmp.budget)}</td>
                  <td style={{ padding: '12px 16px', color: '#fbbf24', fontWeight: 600 }}>{formatCurrency(cmp.spent)}</td>
                  <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{formatNumber(cmp.impressions)}</td>
                  <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{formatNumber(cmp.clicks)}</td>
                  <td style={{ padding: '12px 16px', color: '#60a5fa', fontWeight: 600 }}>{formatNumber(cmp.leads)}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <ExternalLink size={14} style={{ color: '#64748b' }} />
                  </td>
                </tr>
                {expandedCampaign === cmp.id && (
                  <tr key={`${cmp.id}-detail`}>
                    <td colSpan={9} style={{ padding: '16px 24px', background: 'rgba(255,255,255,0.02)' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
                        <div>
                          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Budget Utilization</div>
                          <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${Math.min(100, (cmp.spent / cmp.budget) * 100)}%`, background: cmp.spent > cmp.budget ? '#f87171' : '#34d399', borderRadius: 3 }} />
                          </div>
                          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{((cmp.spent / cmp.budget) * 100).toFixed(1)}% used</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>CTR</div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: '#a78bfa' }}>{((cmp.clicks / cmp.impressions) * 100).toFixed(2)}%</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>CPL</div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: '#fbbf24' }}>{formatCurrency(Math.round(cmp.spent / Math.max(cmp.leads, 1)))}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Duration</div>
                          <div style={{ fontSize: 13, color: '#e2e8f0' }}>{formatDate(cmp.startDate)} - {formatDate(cmp.endDate)}</div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ReportsTab({ client, campaignStats }) {
  const reportData = useMemo(() => ({
    totalReach: formatNumber(campaignStats.totalImpressions),
    totalEngagements: formatNumber(Math.round(campaignStats.totalClicks * 3.2)),
    conversionRate: `${(campaignStats.totalLeads / Math.max(campaignStats.totalClicks, 1) * 100).toFixed(1)}%`,
    roi: `${((client.totalSpent * 3.2) / Math.max(client.totalSpent, 1)).toFixed(1)}x`,
  }), [client, campaignStats])

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 28 }}>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Total Reach</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#60a5fa' }}>{reportData.totalReach}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Total Engagements</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#a78bfa' }}>{reportData.totalEngagements}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Conversion Rate</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#34d399' }}>{reportData.conversionRate}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>ROI</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#fbbf24' }}>{reportData.roi}</div>
        </GlassCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Channel Performance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Google Ads', 'Meta Ads', 'YouTube', 'SEO', 'Email', 'WhatsApp'].map((channel, i) => {
              const vals = [85, 72, 68, 91, 45, 62]
              return (
                <div key={channel}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: '#94a3b8' }}>{channel}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{vals[i]}%</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
                    <div style={{ height: '100%', width: `${vals[i]}%`, borderRadius: 3, background: `linear-gradient(90deg, ${['#60a5fa', '#a78bfa', '#f87171', '#34d399', '#fbbf24', '#2dd4bf'][i]}, ${['#60a5fa', '#a78bfa', '#f87171', '#34d399', '#fbbf24', '#2dd4bf'][i]}80)` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </GlassCard>

        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Monthly Performance</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={client.monthlyRevenue}>
                <defs>
                  <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#4b5563" fontSize={12} tickLine={false} />
                <YAxis stroke="#4b5563" fontSize={12} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0', fontSize: 13 }}
                  formatter={(v) => [formatCurrency(v), 'Value']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#a78bfa" strokeWidth={2} fill="url(#colorPerf)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Insights */}
      <GlassCard style={{ padding: '24px' }}>
        <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>AI-Generated Insights</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          {[
            { type: 'Opportunity', text: 'Google Ads campaigns show 23% higher CTR than industry average. Consider increasing budget allocation.', color: '#34d399' },
            { type: 'Warning', text: 'Meta Ads cost per lead has increased by 12% over the last quarter. Review targeting parameters.', color: '#fbbf24' },
            { type: 'Suggestion', text: 'YouTube channel engagement peaked in May. Align upcoming content strategy with trending educational topics.', color: '#60a5fa' },
          ].map((insight, i) => (
            <div key={i} style={{ padding: '16px', borderRadius: 10, border: `1px solid ${insight.color}20`, background: `${insight.color}08` }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: insight.color, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{insight.type}</div>
              <p style={{ margin: 0, fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>{insight.text}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}

function InvoicesTab({ invoices }) {
  const summary = useMemo(() => {
    const total = invoices.reduce((s, inv) => s + inv.amount, 0)
    const paid = invoices.filter(i => i.status === 'Paid').reduce((s, inv) => s + inv.amount, 0)
    const pending = invoices.filter(i => i.status === 'Pending').reduce((s, inv) => s + inv.amount, 0)
    const overdue = invoices.filter(i => i.status === 'Overdue').reduce((s, inv) => s + inv.amount, 0)
    return { total, paid, pending, overdue }
  }, [invoices])

  const statusColors = {
    Paid: '#34d399',
    Pending: '#fbbf24',
    Overdue: '#f87171',
    Draft: '#64748b',
  }

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Total Invoiced</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#e2e8f0' }}>{formatCurrency(summary.total)}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Paid</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#34d399' }}>{formatCurrency(summary.paid)}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Pending</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#fbbf24' }}>{formatCurrency(summary.pending)}</div>
        </GlassCard>
        <GlassCard style={{ padding: '20px 24px' }}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Overdue</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#f87171' }}>{formatCurrency(summary.overdue)}</div>
        </GlassCard>
      </div>

      <div className="glass-card-static" style={{ borderRadius: 14, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              {['Invoice ID', 'Amount', 'Status', 'Date', 'Due Date', ''].map(h => (
                <th key={h} style={{ padding: '14px 20px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv, i) => (
              <tr
                key={i}
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '14px 20px', fontWeight: 600, color: '#e2e8f0' }}>{inv.id}</td>
                <td style={{ padding: '14px 20px', fontWeight: 700, color: '#f1f5f9', fontSize: 15 }}>{formatCurrency(inv.amount)}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{
                    padding: '4px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                    background: `${statusColors[inv.status]}15`, color: statusColors[inv.status],
                  }}>
                    {inv.status}
                  </span>
                </td>
                <td style={{ padding: '14px 20px', color: '#94a3b8' }}>{formatDate(inv.date)}</td>
                <td style={{ padding: '14px 20px', color: '#94a3b8' }}>{formatDate(inv.dueDate)}</td>
                <td style={{ padding: '14px 20px' }}>
                  <button style={{
                    padding: '5px 12px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.04)', color: '#94a3b8', fontSize: 12, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    <FileText size={12} /> Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
