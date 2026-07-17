'use client'

import { useState, useMemo, useEffect } from 'react'
import {
  Users,
  UserPlus,
  Mail,
  Phone,
  Shield,
  Clock,
  CheckCircle,
  BarChart3,
  Award,
  Activity,
  MoreHorizontal,
  Settings,
} from 'lucide-react'
import GlassCard from '../../components/GlassCard'
import StatusDot from '../../components/StatusDot'
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { initData } from '../../lib/store'
import { formatDate } from '../../lib/utils'

const TABS = ['Members', 'Roles', 'Activity', 'Tasks', 'Approvals']

const DEPT_COLORS = {
  Marketing: '#60a5fa',
  Sales: '#34d399',
  Content: '#a78bfa',
  Design: '#f472b6',
  Technology: '#fbbf24',
  Operations: '#fb923c',
  'Client Services': '#2dd4bf',
}

const AVATAR_COLORS = [
  '#60a5fa', '#a78bfa', '#f472b6', '#34d399', '#fbbf24',
  '#fb923c', '#2dd4bf', '#f87171', '#818cf8', '#c084fc',
  '#38bdf8', '#4ade80',
]

const ROLES_DATA = [
  { name: 'Admin', level: 'Super Admin', color: '#f87171', members: 2, permissions: { dashboard: true, campaigns: true, leads: true, clients: true, team: true, billing: true, settings: true, reports: true, approvals: true } },
  { name: 'Manager', level: 'Department Head', color: '#a78bfa', members: 4, permissions: { dashboard: true, campaigns: true, leads: true, clients: true, team: false, billing: false, settings: false, reports: true, approvals: true } },
  { name: 'Specialist', level: 'Senior', color: '#60a5fa', members: 6, permissions: { dashboard: true, campaigns: true, leads: true, clients: true, team: false, billing: false, settings: false, reports: true, approvals: false } },
  { name: 'Analyst', level: 'Mid-Level', color: '#34d399', members: 4, permissions: { dashboard: true, campaigns: false, leads: true, clients: false, team: false, billing: false, settings: false, reports: true, approvals: false } },
  { name: 'Designer', level: 'Creative', color: '#f472b6', members: 3, permissions: { dashboard: true, campaigns: false, leads: false, clients: false, team: false, billing: false, settings: false, reports: false, approvals: false } },
  { name: 'Executive', level: 'Junior', color: '#fbbf24', members: 3, permissions: { dashboard: true, campaigns: false, leads: true, clients: false, team: false, billing: false, settings: false, reports: false, approvals: false } },
]

const PERMISSION_LABELS = {
  dashboard: 'Dashboard',
  campaigns: 'Campaigns',
  leads: 'Leads',
  clients: 'Clients',
  team: 'Team Management',
  billing: 'Billing',
  settings: 'Settings',
  reports: 'Reports',
  approvals: 'Approvals',
}

const TASK_STATUSES = ['Pending', 'In Progress', 'Review', 'Completed']
const TASK_PRIORITIES = ['Low', 'Medium', 'High', 'Urgent']

function generateTeamTasks(team) {
  const taskNames = [
    'Review Q3 marketing strategy', 'Update Instagram content calendar', 'Analyze Meta Ads campaign data',
    'Design new landing page mockup', 'Send monthly newsletter to clients', 'Optimize Google Ads keywords',
    'Prepare weekly performance report', 'Update CRM with new lead data', 'Create social media graphics',
    'Write blog post for SEO campaign', 'Set up A/B test for email subject lines', 'Audit client website analytics',
    'Draft WhatsApp broadcast message', 'Review and approve ad creatives', 'Schedule LinkedIn thought leadership post',
    'Update brand guidelines document', 'Conduct competitor analysis report', 'Configure new automation workflow',
    'Prepare client presentation deck', 'Troubleshoot email deliverability issues',
  ]
  return taskNames.map((name, i) => ({
    id: `task-${i + 1}`,
    title: name,
    assignee: team[i % team.length].name,
    assigneeId: team[i % team.length].id,
    dueDate: new Date(Date.now() + (i - 5) * 86400000).toISOString(),
    status: TASK_STATUSES[i % 4],
    priority: TASK_PRIORITIES[i % 4],
    department: team[i % team.length].department,
    createdAt: new Date(Date.now() - (30 - i) * 86400000).toISOString(),
  }))
}

function generateApprovals(team) {
  const items = [
    { title: 'Meta Ads budget increase - Summer Campaign', requestedBy: team[0].name, type: 'Budget', amount: '₹2,50,000' },
    { title: 'New client contract - DPS Gurgaon', requestedBy: team[1].name, type: 'Contract', amount: '₹4,80,000' },
    { title: 'Influencer partnership - Education Influencer Pack', requestedBy: team[3].name, type: 'Partnership', amount: '₹1,20,000' },
    { title: 'Landing page redesign - Admission 2026', requestedBy: team[8].name, type: 'Design', amount: '₹35,000' },
    { title: 'LinkedIn premium subscription renewal', requestedBy: team[5].name, type: 'Tool', amount: '₹18,000' },
    { title: 'New WhatsApp Business API setup', requestedBy: team[13].name, type: 'Technology', amount: '₹45,000' },
    { title: 'Video production - Campus tour series', requestedBy: team[7].name, type: 'Content', amount: '₹80,000' },
    { title: 'Google Ads campaign - Republic Day push', requestedBy: team[4].name, type: 'Campaign', amount: '₹1,75,000' },
  ]
  return items.map((item, i) => ({
    ...item,
    id: `appr-${i + 1}`,
    status: i < 2 ? 'Pending' : 'In Review',
    requestedAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
  }))
}

function generateActivityFeed(team) {
  const actions = [
    { action: 'Published 5 Instagram posts for DPS Bangalore', type: 'post' },
    { action: 'Updated Meta Ads campaign budget allocation', type: 'campaign' },
    { action: 'Completed lead qualification for 12 new leads', type: 'lead' },
    { action: 'Sent weekly newsletter to 15,000 subscribers', type: 'email' },
    { action: 'Generated Q3 performance report', type: 'report' },
    { action: 'Added new team member to CRM module', type: 'team' },
    { action: 'Optimized Google Ads keywords for lower CPC', type: 'campaign' },
    { action: 'Created new landing page for Summer Camp', type: 'design' },
    { action: 'Responded to 8 client queries on WhatsApp', type: 'whatsapp' },
    { action: 'Completed SEO audit for 3 client websites', type: 'seo' },
    { action: 'Updated content calendar for July', type: 'content' },
    { action: 'Approved ad creatives for Independence Day', type: 'approval' },
    { action: 'Analyzed competitor strategies and shared insights', type: 'analysis' },
    { action: 'Set up new email automation for lead nurturing', type: 'automation' },
    { action: 'Delivered client presentation for DPS Noida', type: 'client' },
    { action: 'Launched retargeting campaign on Meta', type: 'campaign' },
    { action: 'Published blog article on STEM Education', type: 'content' },
    { action: 'Optimized LinkedIn ad targeting parameters', type: 'campaign' },
    { action: 'Completed WhatsApp chatbot training flow', type: 'automation' },
    { action: 'Generated monthly revenue dashboard for management', type: 'report' },
  ]
  return actions.map((a, i) => ({
    ...a,
    id: `act-${i + 1}`,
    member: team[i % team.length].name,
    memberId: team[i % team.length].id,
    timestamp: new Date(Date.now() - i * 1800000).toISOString(),
  }))
}

const TYPE_ICONS = {
  post: '#a78bfa', campaign: '#60a5fa', lead: '#34d399', email: '#fbbf24',
  report: '#fb923c', team: '#2dd4bf', design: '#f472b6', whatsapp: '#4ade80',
  seo: '#818cf8', content: '#c084fc', approval: '#f87171', analysis: '#38bdf8',
  automation: '#34d399', client: '#60a5fa',
}

export default function TeamPage() {
  const { team: rawTeam = [] } = initData()
  const [team, setTeam] = useState([])
  const [activeTab, setActiveTab] = useState('Members')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDept, setFilterDept] = useState('All')
  const [isLoaded, setIsLoaded] = useState(false)
  const [tasks, setTasks] = useState([])
  const [approvals, setApprovals] = useState([])
  const [activityFeed, setActivityFeed] = useState([])

  useEffect(() => {
    const enriched = rawTeam.map((m, i) => ({
      ...m,
      status: m.status || 'Active',
      department: m.department || ['Marketing', 'Sales', 'Content', 'Design', 'Technology', 'Operations', 'Client Services'][i % 7],
    }))
    setTeam(enriched)
    setTasks(generateTeamTasks(enriched))
    setApprovals(generateApprovals(enriched))
    setActivityFeed(generateActivityFeed(enriched))
    setIsLoaded(true)
  }, [rawTeam])

  const departments = useMemo(() => ['All', ...new Set(team.map(m => m.department))], [team])

  const filteredTeam = useMemo(() => {
    let result = [...team]
    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
      )
    }
    if (filterDept !== 'All') result = result.filter(m => m.department === filterDept)
    return result
  }, [team, searchTerm, filterDept])

  const kpis = useMemo(() => {
    const active = team.filter(m => m.status === 'Active').length
    const away = team.filter(m => m.status === 'Away').length
    const totalCompleted = team.reduce((s, m) => s + m.tasksCompleted, 0)
    const totalPending = team.reduce((s, m) => s + m.tasksPending, 0)
    const avgPerf = team.length > 0 ? Math.round(team.reduce((s, m) => s + m.performance, 0) / team.length) : 0
    return { active, away, totalCompleted, totalPending, avgPerf, total: team.length }
  }, [team])

  const chartData = useMemo(() => {
    return departments.filter(d => d !== 'All').map(dept => ({
      name: dept.length > 10 ? dept.slice(0, 10) + '…' : dept,
      members: team.filter(m => m.department === dept).length,
      completed: team.filter(m => m.department === dept).reduce((s, m) => s + m.tasksCompleted, 0),
    }))
  }, [team, departments])

  if (!isLoaded) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="glass-card" style={{ padding: '48px 64px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, color: '#e2e8f0' }}>Loading Team Management...</div>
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
            Team Management
          </h1>
          <p style={{ color: '#94a3b8', margin: '4px 0 0', fontSize: 14 }}>
            Education Gateway - AI-Powered Marketing Automation
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}>
            <Settings size={16} />
            Settings
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', border: 'none' }}>
            <UserPlus size={16} />
            Add Member
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Members', value: kpis.total, icon: <Users size={20} />, color: '#60a5fa', sub: `${kpis.active} active` },
          { label: 'Tasks Completed', value: kpis.totalCompleted, icon: <CheckCircle size={20} />, color: '#34d399', sub: 'All time' },
          { label: 'Tasks Pending', value: kpis.totalPending, icon: <Clock size={20} />, color: '#fbbf24', sub: 'Across team' },
          { label: 'Avg Performance', value: `${kpis.avgPerf}%`, icon: <BarChart3 size={20} />, color: '#a78bfa', sub: 'Team average' },
          { label: 'Online Now', value: kpis.active, icon: <Activity size={20} />, color: '#22C55E', sub: 'Currently active' },
          { label: 'Pending Approvals', value: approvals.filter(a => a.status === 'Pending').length, icon: <Shield size={20} />, color: '#fb923c', sub: 'Awaiting review' },
        ].map((kpi, i) => (
          <GlassCard key={i} style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${kpi.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: kpi.color }}>
                {kpi.icon}
              </div>
              <MoreHorizontal size={16} style={{ color: '#4b5563', cursor: 'pointer' }} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', lineHeight: 1 }}>{kpi.value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{kpi.label}</div>
            <div style={{ fontSize: 11, color: kpi.color, marginTop: 2 }}>{kpi.sub}</div>
          </GlassCard>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
        {TABS.map(tab => {
          const counts = {
            Members: team.length,
            Roles: ROLES_DATA.length,
            Activity: activityFeed.length,
            Tasks: tasks.length,
            Approvals: approvals.length,
          }
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 22px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                background: activeTab === tab ? 'rgba(96,165,250,0.15)' : 'transparent',
                color: activeTab === tab ? '#60a5fa' : '#64748b',
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              {tab}
              <span style={{
                fontSize: 11, fontWeight: 700, padding: '1px 7px', borderRadius: 10,
                background: activeTab === tab ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.05)',
                color: activeTab === tab ? '#60a5fa' : '#64748b',
              }}>
                {counts[tab]}
              </span>
            </button>
          )
        })}
      </div>

      {/* ====== MEMBERS TAB ====== */}
      {activeTab === 'Members' && (
        <div>
          {/* Search & Filters */}
          <div className="glass-card-static" style={{ padding: '16px 20px', marginBottom: 24, borderRadius: 14, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
              <input
                className="input-glass"
                placeholder="Search by name, role, email, department..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '10px 14px 10px 36px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none' }}
              />
              <svg style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <select
              value={filterDept}
              onChange={e => setFilterDept(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', color: '#e2e8f0', fontSize: 14, outline: 'none', cursor: 'pointer' }}
            >
              {departments.map(d => <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>)}
            </select>
            <div style={{ fontSize: 13, color: '#64748b' }}>
              Showing <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{filteredTeam.length}</span> of {team.length} members
            </div>
          </div>

          {/* Members Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
            {filteredTeam.map((member, i) => {
              const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2)
              const avatarColor = AVATAR_COLORS[i % AVATAR_COLORS.length]
              const deptColor = DEPT_COLORS[member.department] || '#60a5fa'
              const statusMap = { Active: 'active', Away: 'paused', Offline: 'paused', Busy: 'pending' }
              const statusLabel = member.status === 'Active' ? 'Online' : member.status === 'Away' ? 'Away' : member.status === 'Busy' ? 'Busy' : 'Offline'

              return (
                <GlassCard key={member.id} style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {/* Top accent bar */}
                  <div style={{ height: 3, background: `linear-gradient(90deg, ${avatarColor}, ${avatarColor}40)` }} />

                  <div style={{ padding: '20px 24px' }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <div style={{
                          width: 48, height: 48, borderRadius: 14,
                          background: `linear-gradient(135deg, ${avatarColor}30, ${avatarColor}10)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          border: `1px solid ${avatarColor}40`,
                          fontSize: 16, fontWeight: 700, color: avatarColor,
                        }}>
                          {initials}
                        </div>
                        <div>
                          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>{member.name}</h3>
                          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{member.role}</div>
                        </div>
                      </div>
                      <MoreHorizontal size={16} style={{ color: '#4b5563', cursor: 'pointer', flexShrink: 0 }} />
                    </div>

                    {/* Department & Status */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                        background: `${deptColor}15`, color: deptColor, border: `1px solid ${deptColor}30`,
                      }}>
                        {member.department}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.04)' }}>
                        <StatusDot status={statusMap[member.status] || 'paused'} size="xs" />
                        <span style={{ color: '#94a3b8' }}>{statusLabel}</span>
                      </span>
                    </div>

                    {/* Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#94a3b8' }}>
                        <Mail size={12} style={{ color: '#a78bfa', flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{member.email}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#94a3b8' }}>
                        <Phone size={12} style={{ color: '#34d399', flexShrink: 0 }} />
                        {member.phone}
                      </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '12px 0' }} />

                    {/* Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
                        <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Completed</div>
                        <div style={{ fontSize: 17, fontWeight: 700, color: '#34d399' }}>{member.tasksCompleted}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
                        <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Pending</div>
                        <div style={{ fontSize: 17, fontWeight: 700, color: '#fbbf24' }}>{member.tasksPending}</div>
                      </div>
                    </div>

                    {/* Performance Bar */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ fontSize: 11, color: '#64748b' }}>Performance</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: member.performance >= 90 ? '#34d399' : member.performance >= 75 ? '#60a5fa' : '#fbbf24' }}>
                          {member.performance}%
                        </span>
                      </div>
                      <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: 3, transition: 'width 0.6s ease',
                          width: `${member.performance}%`,
                          background: member.performance >= 90
                            ? 'linear-gradient(90deg, #34d399, #22C55E)'
                            : member.performance >= 75
                              ? 'linear-gradient(90deg, #60a5fa, #3B82F6)'
                              : 'linear-gradient(90deg, #fbbf24, #F59E0B)',
                        }} />
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{ padding: '8px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#4b5563' }}>
                    <span>Joined {formatDate(member.joinedAt)}</span>
                    <span>Last active {formatDate(member.lastActive)}</span>
                  </div>
                </GlassCard>
              )
            })}
          </div>

          {filteredTeam.length === 0 && (
            <div className="glass-card" style={{ padding: 64, textAlign: 'center' }}>
              <Users size={48} style={{ color: '#374151', marginBottom: 16 }} />
              <h3 style={{ color: '#94a3b8', margin: 0, fontSize: 18 }}>No team members found</h3>
              <p style={{ color: '#4b5563', margin: '8px 0 0', fontSize: 14 }}>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* ====== ROLES TAB ====== */}
      {activeTab === 'Roles' && (
        <div>
          {/* Role Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
            {ROLES_DATA.map((role, i) => (
              <GlassCard key={role.name} style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ height: 3, background: `linear-gradient(90deg, ${role.color}, ${role.color}40)` }} />
                <div style={{ padding: '20px 24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: `${role.color}15`, border: `1px solid ${role.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Shield size={20} style={{ color: role.color }} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#f1f5f9' }}>{role.name}</h3>
                        <div style={{ fontSize: 12, color: '#94a3b8' }}>{role.level}</div>
                      </div>
                    </div>
                    <span style={{
                      padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                      background: `${role.color}15`, color: role.color,
                    }}>
                      {role.members} members
                    </span>
                  </div>

                  {/* Permissions mini list */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {Object.entries(role.permissions).filter(([, v]) => v).map(([key]) => (
                      <span key={key} style={{
                        padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600,
                        background: 'rgba(52,211,153,0.1)', color: '#34d399',
                      }}>
                        {PERMISSION_LABELS[key]}
                      </span>
                    ))}
                    {Object.entries(role.permissions).filter(([, v]) => !v).map(([key]) => (
                      <span key={key} style={{
                        padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 500,
                        background: 'rgba(255,255,255,0.03)', color: '#4b5563', textDecoration: 'line-through',
                      }}>
                        {PERMISSION_LABELS[key]}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Permission Matrix */}
          <GlassCard style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Permission Matrix</h3>
              <Settings size={16} style={{ color: '#64748b' }} />
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <th style={{ padding: '14px 20px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Permission</th>
                    {ROLES_DATA.map(role => (
                      <th key={role.name} style={{ padding: '14px 16px', textAlign: 'center', color: role.color, fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {role.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(PERMISSION_LABELS).map(([key, label]) => (
                    <tr key={key} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '12px 20px', color: '#94a3b8', fontWeight: 500 }}>{label}</td>
                      {ROLES_DATA.map(role => (
                        <td key={role.name} style={{ padding: '12px 16px', textAlign: 'center' }}>
                          {role.permissions[key] ? (
                            <CheckCircle size={16} style={{ color: '#34d399' }} />
                          ) : (
                            <span style={{ display: 'inline-block', width: 16, height: 2, borderRadius: 1, background: '#374151' }} />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* ====== ACTIVITY TAB ====== */}
      {activeTab === 'Activity' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          {/* Timeline */}
          <GlassCard style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Team Activity Timeline</h3>
            </div>
            <div style={{ padding: '8px 0', maxHeight: 600, overflowY: 'auto' }}>
              {activityFeed.map((item, i) => {
                const member = team.find(m => m.id === item.memberId)
                const initials = item.member.split(' ').map(n => n[0]).join('').slice(0, 2)
                const dotColor = TYPE_ICONS[item.type] || '#64748b'

                return (
                  <div key={item.id} style={{ display: 'flex', gap: 16, padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    {/* Timeline connector */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background: `${AVATAR_COLORS[i % AVATAR_COLORS.length]}20`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, color: AVATAR_COLORS[i % AVATAR_COLORS.length],
                        border: `1px solid ${AVATAR_COLORS[i % AVATAR_COLORS.length]}30`,
                      }}>
                        {initials}
                      </div>
                      {i < activityFeed.length - 1 && (
                        <div style={{ width: 1, flex: 1, background: 'rgba(255,255,255,0.06)', marginTop: 4 }} />
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                        <div>
                          <span style={{ fontWeight: 600, color: '#f1f5f9', fontSize: 13 }}>{item.member}</span>
                          <span style={{ fontSize: 13, color: '#94a3b8', marginLeft: 6 }}>{item.action}</span>
                        </div>
                        <span style={{
                          padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600,
                          background: `${dotColor}15`, color: dotColor, flexShrink: 0, textTransform: 'capitalize',
                        }}>
                          {item.type}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#4b5563', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={10} />
                        {new Date(item.timestamp).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          {/* Sidebar: Activity by department + recent */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <GlassCard style={{ padding: '20px 24px' }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>Activity by Department</h3>
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} />
                    <YAxis stroke="#4b5563" fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 }}
                    />
                    <Bar dataKey="completed" fill="#60a5fa" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard style={{ padding: '20px 24px' }}>
              <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>Top Performers</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[...team].sort((a, b) => b.performance - a.performance).slice(0, 5).map((member, i) => {
                  const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2)
                  return (
                    <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.03)' }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: 8, fontSize: 10, fontWeight: 700,
                        background: `${AVATAR_COLORS[i % AVATAR_COLORS.length]}20`,
                        color: AVATAR_COLORS[i % AVATAR_COLORS.length],
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {initials}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{member.name}</div>
                        <div style={{ fontSize: 10, color: '#64748b' }}>{member.department}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Award size={12} style={{ color: '#fbbf24' }} />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#34d399' }}>{member.performance}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* ====== TASKS TAB ====== */}
      {activeTab === 'Tasks' && (
        <div>
          {/* Task Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
            {TASK_STATUSES.map(status => {
              const count = tasks.filter(t => t.status === status).length
              const colors = { 'Pending': '#fbbf24', 'In Progress': '#60a5fa', 'Review': '#a78bfa', 'Completed': '#34d399' }
              return (
                <GlassCard key={status} style={{ padding: '16px 20px', textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: colors[status] }}>{count}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{status}</div>
                </GlassCard>
              )
            })}
          </div>

          {/* Task Table */}
          <div className="glass-card-static" style={{ borderRadius: 14, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  {['Task', 'Assignee', 'Department', 'Due Date', 'Priority', 'Status'].map(h => (
                    <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tasks.map(task => {
                  const member = team.find(m => m.id === task.assigneeId)
                  const initials = task.assignee.split(' ').map(n => n[0]).join('').slice(0, 2)
                  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed'
                  const statusColors = { 'Pending': '#fbbf24', 'In Progress': '#60a5fa', 'Review': '#a78bfa', 'Completed': '#34d399' }
                  const priorityColors = { 'Low': '#94a3b8', 'Medium': '#fbbf24', 'High': '#fb923c', 'Urgent': '#f87171' }

                  return (
                    <tr key={task.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{
                            width: 6, height: 6, borderRadius: 3, flexShrink: 0,
                            background: statusColors[task.status],
                          }} />
                          <span style={{ fontWeight: 500, color: '#e2e8f0' }}>{task.title}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: 8, fontSize: 10, fontWeight: 700,
                            background: `${AVATAR_COLORS[team.indexOf(member) % AVATAR_COLORS.length]}20`,
                            color: AVATAR_COLORS[team.indexOf(member) % AVATAR_COLORS.length],
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            {initials}
                          </div>
                          <span style={{ color: '#94a3b8' }}>{task.assignee}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', color: DEPT_COLORS[task.department] || '#94a3b8', fontSize: 12 }}>
                        {task.department}
                      </td>
                      <td style={{ padding: '12px 16px', color: isOverdue ? '#f87171' : '#94a3b8' }}>
                        {formatDate(task.dueDate)}
                        {isOverdue && <span style={{ fontSize: 10, color: '#f87171', marginLeft: 6, fontWeight: 600 }}>OVERDUE</span>}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{
                          padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                          background: `${priorityColors[task.priority]}15`, color: priorityColors[task.priority],
                        }}>
                          {task.priority}
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{
                          padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                          background: `${statusColors[task.status]}15`, color: statusColors[task.status],
                        }}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ====== APPROVALS TAB ====== */}
      {activeTab === 'Approvals' && (
        <div>
          {/* Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
            <GlassCard style={{ padding: '18px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(251,191,36,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Clock size={18} style={{ color: '#fbbf24' }} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#fbbf24' }}>{approvals.filter(a => a.status === 'Pending').length}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Pending</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard style={{ padding: '18px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(96,165,250,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Activity size={18} style={{ color: '#60a5fa' }} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#60a5fa' }}>{approvals.filter(a => a.status === 'In Review').length}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>In Review</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard style={{ padding: '18px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(52,211,153,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle size={18} style={{ color: '#34d399' }} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#34d399' }}>{approvals.length}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Total Requests</div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Approval Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {approvals.map((item, i) => {
              const requester = team.find(m => m.name === item.requestedBy)
              const initials = item.requestedBy.split(' ').map(n => n[0]).join('').slice(0, 2)
              const isPending = item.status === 'Pending'
              const typeColors = {
                Budget: '#f87171', Contract: '#60a5fa', Partnership: '#a78bfa',
                Design: '#f472b6', Tool: '#fbbf24', Technology: '#34d399',
                Content: '#c084fc', Campaign: '#2dd4bf',
              }
              const color = typeColors[item.type] || '#64748b'

              return (
                <GlassCard key={item.id} style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ height: 3, background: `linear-gradient(90deg, ${color}, ${color}40)` }} />
                  <div style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                      <div style={{ flex: 1, minWidth: 200 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: 10,
                            background: `${AVATAR_COLORS[i % AVATAR_COLORS.length]}20`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 12, fontWeight: 700, color: AVATAR_COLORS[i % AVATAR_COLORS.length],
                          }}>
                            {initials}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, color: '#f1f5f9', fontSize: 13 }}>{item.requestedBy}</div>
                            <div style={{ fontSize: 11, color: '#64748b' }}>
                              Requested {new Date(item.requestedAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                        <h4 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>{item.title}</h4>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={{
                            padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                            background: `${color}15`, color: color,
                          }}>
                            {item.type}
                          </span>
                          <span style={{
                            padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                            background: isPending ? 'rgba(251,191,36,0.12)' : 'rgba(96,165,250,0.12)',
                            color: isPending ? '#fbbf24' : '#60a5fa',
                          }}>
                            {item.status}
                          </span>
                          <span style={{ fontSize: 14, fontWeight: 700, color: '#34d399' }}>{item.amount}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                        <button className="btn-primary" style={{ padding: '8px 18px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <CheckCircle size={14} />
                          Approve
                        </button>
                        <button className="btn-secondary" style={{ padding: '8px 18px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: '1px solid rgba(248,113,113,0.3)', background: 'rgba(248,113,113,0.08)', color: '#f87171' }}>
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
