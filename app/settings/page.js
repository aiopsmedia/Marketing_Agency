'use client';
import { useState } from 'react';
import {
  User, Building2, Palette, Bell, Shield, Key, Puzzle,
  Save, Eye, EyeOff, Copy, Check, Globe, Lock,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import { AdminRestrictionModal } from '../../components/Modal';

const SUB_TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
  { id: 'theme', label: 'Theme', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'apikeys', label: 'API Keys', icon: Key },
  { id: 'integrations', label: 'Integrations', icon: Puzzle },
];

const ACCENT_COLORS = [
  { name: 'Blue', value: '#2563EB' },
  { name: 'Purple', value: '#7C3AED' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Amber', value: '#F59E0B' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Pink', value: '#EC4899' },
];

const INTEGRATIONS = [
  { id: 'meta', name: 'Meta Ads', desc: 'Facebook & Instagram advertising', color: '#1877F2', category: 'Ads' },
  { id: 'google', name: 'Google Ads', desc: 'Search, Display & YouTube ads', color: '#22C55E', category: 'Ads' },
  { id: 'linkedin', name: 'LinkedIn', desc: 'Professional network campaigns', color: '#0A66C2', category: 'Ads' },
  { id: 'mailchimp', name: 'Mailchimp', desc: 'Email marketing automation', color: '#FFE01B', category: 'Email' },
  { id: 'slack', name: 'Slack', desc: 'Team notifications & alerts', color: '#611F69', category: 'Comms' },
  { id: 'zapier', name: 'Zapier', desc: 'Workflow automation hub', color: '#FF4A00', category: 'Automation' },
  { id: 'ga4', name: 'Google Analytics', desc: 'Website analytics & insights', color: '#F59E0B', category: 'Analytics' },
];

const SESSIONS = [
  { device: 'MacBook Pro — Chrome', ip: '103.21.58.xx', location: 'Mumbai, India', current: true, lastActive: 'Now' },
  { device: 'iPhone 15 — Safari', ip: '103.21.58.xx', location: 'Mumbai, India', current: false, lastActive: '2 hours ago' },
  { device: 'Windows PC — Firefox', ip: '49.36.128.xx', location: 'Delhi, India', current: false, lastActive: '3 days ago' },
];

function Toggle({ enabled, onToggle, size = 'md' }) {
  const dims = size === 'sm' ? 'w-9 h-5' : 'w-11 h-6';
  const dot = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const translate = enabled
    ? (size === 'sm' ? 'translate-x-4.5' : 'translate-x-5')
    : 'translate-x-0.5';
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`${dims} rounded-full relative transition-colors duration-200 flex-shrink-0 ${
        enabled ? 'bg-[#2563EB]' : 'bg-white/[0.08]'
      }`}
    >
      <span
        className={`absolute top-0.5 ${dot} rounded-full bg-white transition-transform duration-200 ${translate}`}
      />
    </button>
  );
}

function FieldLabel({ children }) {
  return <label className="block text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5 font-medium">{children}</label>;
}

function TextInput({ value, onChange, placeholder, type = 'text', disabled = false, className = '' }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`input-glass w-full ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    />
  );
}

function SectionTitle({ children, className = '' }) {
  return <h3 className={`text-sm font-semibold text-white mb-4 ${className}`}>{children}</h3>;
}

function SavedBadge({ show }) {
  if (!show) return null;
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-[#22C55E] font-medium animate-pulse">
      <Check size={12} /> Saved
    </span>
  );
}

/* ─── Profile Tab ─── */
function ProfileTab() {
  const [profile, setProfile] = useState({
    name: 'Rajesh Sharma',
    email: 'rajesh@educationgateway.in',
    phone: '+91 98765 43210',
    role: 'Admin',
    company: 'Education Gateway',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard className="flex flex-col sm:flex-row items-start gap-6">
        <div className="relative group">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center text-white text-2xl font-bold">
            RS
          </div>
          <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[11px] font-medium text-white">
            Change
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white">{profile.name}</h3>
          <p className="text-[var(--color-text-muted)] text-sm">{profile.email}</p>
          <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#2563EB]/15 text-[#60A5FA]">
            <Shield size={10} /> {profile.role}
          </span>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center justify-between mb-5">
          <SectionTitle className="mb-0">Personal Information</SectionTitle>
          <SavedBadge show={saved} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel>Full Name</FieldLabel>
            <TextInput
              value={profile.name}
              onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
              placeholder="Full name"
            />
          </div>
          <div>
            <FieldLabel>Email</FieldLabel>
            <TextInput
              value={profile.email}
              onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
              placeholder="Email address"
              type="email"
            />
          </div>
          <div>
            <FieldLabel>Phone</FieldLabel>
            <TextInput
              value={profile.phone}
              onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
              placeholder="Phone number"
            />
          </div>
          <div>
            <FieldLabel>Company</FieldLabel>
            <TextInput
              value={profile.company}
              onChange={e => setProfile(p => ({ ...p, company: e.target.value }))}
              placeholder="Company name"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button onClick={handleSave} className="btn-primary inline-flex items-center gap-2">
            <Save size={14} /> Save Changes
          </button>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Workspace Tab ─── */
function WorkspaceTab() {
  const [ws, setWs] = useState({
    name: 'Education Gateway',
    url: 'educationgateway.aiopsmedia.com',
    timezone: 'Asia/Kolkata',
    language: 'en',
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard>
        <SectionTitle>Workspace Details</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <FieldLabel>Workspace Name</FieldLabel>
            <TextInput
              value={ws.name}
              onChange={e => setWs(w => ({ ...w, name: e.target.value }))}
            />
          </div>
          <div>
            <FieldLabel>Workspace URL</FieldLabel>
            <TextInput
              value={ws.url}
              onChange={e => setWs(w => ({ ...w, url: e.target.value }))}
            />
          </div>
          <div>
            <FieldLabel>Timezone</FieldLabel>
            <select
              value={ws.timezone}
              onChange={e => setWs(w => ({ ...w, timezone: e.target.value }))}
              className="input-glass w-full"
            >
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="America/New_York">America/New_York (EST)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST)</option>
              <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
            </select>
          </div>
          <div>
            <FieldLabel>Language</FieldLabel>
            <select
              value={ws.language}
              onChange={e => setWs(w => ({ ...w, language: e.target.value }))}
              className="input-glass w-full"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ar">Arabic</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button className="btn-primary inline-flex items-center gap-2">
            <Save size={14} /> Save
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Plan & Billing</SectionTitle>
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#7C3AED]/15 text-[#A78BFA]">
                Enterprise
              </span>
              <span className="text-[var(--color-text-muted)] text-xs">Active</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              Unlimited campaigns, AI content generation, priority support & white-label reports.
            </p>
          </div>
          <div className="glass-card-static p-3 rounded-xl text-center min-w-[120px]">
            <p className="text-2xl font-bold text-white">&#8377;49K</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">/month</p>
            <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Renews Aug 2026</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Theme Tab ─── */
function ThemeTab() {
  const [darkMode, setDarkMode] = useState(true);
  const [accent, setAccent] = useState('#2563EB');
  const [sidebarRight, setSidebarRight] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard>
        <SectionTitle>Appearance</SectionTitle>
        <div className="flex items-center justify-between py-3 border-b border-white/[0.06]">
          <div>
            <p className="text-sm font-medium text-white">Dark Mode</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">Switch between dark and light interface</p>
          </div>
          <Toggle enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>
        <div className="flex items-center justify-between py-3 border-b border-white/[0.06]">
          <div>
            <p className="text-sm font-medium text-white">Sidebar Position</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">Toggle sidebar to the right side</p>
          </div>
          <Toggle enabled={sidebarRight} onToggle={() => setSidebarRight(!sidebarRight)} />
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Accent Color</SectionTitle>
        <div className="flex flex-wrap gap-3">
          {ACCENT_COLORS.map(c => (
            <button
              key={c.value}
              onClick={() => setAccent(c.value)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 border-2 ${
                accent === c.value ? 'border-white scale-110' : 'border-transparent hover:scale-105'
              }`}
              style={{ background: `${c.value}25` }}
              title={c.name}
            >
              <div className="w-5 h-5 rounded-full" style={{ background: c.value }} />
            </button>
          ))}
        </div>
        <p className="text-[11px] text-[var(--color-text-muted)] mt-3">
          Selected: <span className="text-white font-medium">{ACCENT_COLORS.find(c => c.value === accent)?.name}</span>
        </p>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Preview</SectionTitle>
        <div className="flex items-center gap-3">
          <button className="btn-primary text-xs px-4 py-2 rounded-xl">Primary Button</button>
          <button className="btn-secondary text-xs px-4 py-2 rounded-xl">Secondary Button</button>
          <span className="px-3 py-1 rounded-lg text-[11px] font-medium" style={{ background: `${accent}20`, color: accent }}>
            Accent Badge
          </span>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Notifications Tab ─── */
function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    email: true,
    push: true,
    sms: false,
    inApp: true,
    frequency: 'realtime',
  });

  const toggle = key => setPrefs(p => ({ ...p, [key]: !p[key] }));

  const channels = [
    { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email', icon: Bell },
    { key: 'push', label: 'Push Notifications', desc: 'Browser & mobile push alerts', icon: Globe },
    { key: 'sms', label: 'SMS Notifications', desc: 'Critical alerts via text message', icon: Key },
    { key: 'inApp', label: 'In-App Notifications', desc: 'Notification center inside the app', icon: Puzzle },
  ];

  const frequencies = [
    { value: 'realtime', label: 'Realtime', desc: 'Instant alerts as events happen' },
    { value: 'hourly', label: 'Hourly', desc: 'Batched alerts every hour' },
    { value: 'daily', label: 'Daily', desc: 'Once-a-day digest' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard>
        <SectionTitle>Notification Channels</SectionTitle>
        <div className="space-y-1">
          {channels.map(ch => (
            <div
              key={ch.key}
              className="flex items-center justify-between py-3 border-b border-white/[0.06] last:border-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.05)', color: prefs[ch.key] ? '#60A5FA' : 'var(--color-text-muted)' }}
                >
                  <ch.icon size={14} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{ch.label}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)]">{ch.desc}</p>
                </div>
              </div>
              <Toggle enabled={prefs[ch.key]} onToggle={() => toggle(ch.key)} size="sm" />
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Notification Frequency</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {frequencies.map(f => (
            <button
              key={f.value}
              onClick={() => setPrefs(p => ({ ...p, frequency: f.value }))}
              className={`glass-card-static p-4 rounded-xl text-left transition-all duration-200 ${
                prefs.frequency === f.value
                  ? 'ring-2 ring-[#2563EB] bg-[#2563EB]/5'
                  : 'hover:bg-white/[0.03]'
              }`}
            >
              <p className={`text-sm font-medium ${prefs.frequency === f.value ? 'text-[#60A5FA]' : 'text-white'}`}>
                {f.label}
              </p>
              <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{f.desc}</p>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Security Tab ─── */
function SecurityTab() {
  const [showPass, setShowPass] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [showAdminModal, setShowAdminModal] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard>
        <SectionTitle>Change Password</SectionTitle>
        <div className="space-y-4 max-w-md">
          <div>
            <FieldLabel>Current Password</FieldLabel>
            <div className="relative">
              <TextInput
                value={passwords.current}
                onChange={e => setPasswords(p => ({ ...p, current: e.target.value }))}
                type={showPass ? 'text' : 'password'}
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white transition-colors"
              >
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <div>
            <FieldLabel>New Password</FieldLabel>
            <TextInput
              value={passwords.newPass}
              onChange={e => setPasswords(p => ({ ...p, newPass: e.target.value }))}
              type={showPass ? 'text' : 'password'}
              placeholder="Enter new password"
            />
          </div>
          <div>
            <FieldLabel>Confirm Password</FieldLabel>
            <TextInput
              value={passwords.confirm}
              onChange={e => setPasswords(p => ({ ...p, confirm: e.target.value }))}
              type={showPass ? 'text' : 'password'}
              placeholder="Confirm new password"
            />
          </div>
          <button className="btn-primary inline-flex items-center gap-2">
            <Lock size={14} /> Update Password
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E]">
              <Shield size={18} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
              <p className="text-[11px] text-[var(--color-text-muted)]">
                {twoFactor ? 'Enabled — extra layer of security active' : 'Disabled — add an extra layer of security'}
              </p>
            </div>
          </div>
          <Toggle enabled={twoFactor} onToggle={() => setTwoFactor(!twoFactor)} />
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Active Sessions</SectionTitle>
        <div className="space-y-3">
          {SESSIONS.map((s, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-3 border-b border-white/[0.06] last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                  s.current ? 'bg-[#2563EB]/15 text-[#60A5FA]' : 'bg-white/[0.05] text-[var(--color-text-muted)]'
                }`}>
                  <Globe size={14} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{s.device}</p>
                    {s.current && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-[#22C55E]/15 text-[#22C55E]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--color-text-muted)]">
                    {s.ip} &middot; {s.location} &middot; {s.lastActive}
                  </p>
                </div>
              </div>
              {!s.current && (
                <button className="text-[11px] text-[#EF4444] hover:underline font-medium">Revoke</button>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── API Keys Tab ─── */
function APIKeysTab() {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const apiKey = 'egw_live_k8x2m9p4q7r1t5v3w6y0z8a2b4c6d8e';

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <GlassCard>
        <SectionTitle>API Key</SectionTitle>
        <div className="space-y-4">
          <div>
            <FieldLabel>Production Key</FieldLabel>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <TextInput
                  value={showKey ? apiKey : apiKey.replace(/./g, '*')}
                  disabled
                  className="font-mono text-xs pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-white transition-colors"
                >
                  {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <button
                onClick={handleCopy}
                className="btn-secondary px-3 py-2.5 rounded-xl flex-shrink-0 inline-flex items-center gap-1.5"
              >
                {copied ? <Check size={14} className="text-[#22C55E]" /> : <Copy size={14} />}
                <span className="text-xs">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <div className="glass-card-static p-3 rounded-xl">
            <p className="text-[11px] text-[var(--color-text-muted)]">
              Keep your API key secret. Do not expose it in client-side code or public repositories.
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Webhook URL</SectionTitle>
        <div className="space-y-4">
          <div>
            <FieldLabel>Endpoint</FieldLabel>
            <TextInput
              value="https://educationgateway.in/api/webhooks/egw"
              placeholder="https://your-domain.com/webhook"
            />
          </div>
          <div className="glass-card-static p-3 rounded-xl">
            <p className="text-[11px] text-[var(--color-text-muted)]">
              Webhook events include: lead.created, campaign.completed, payment.received, report.generated
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <SectionTitle>Rate Limits</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="glass-card-static p-3 rounded-xl text-center">
            <p className="text-xl font-bold text-[#60A5FA]">1,000</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">Requests / minute</p>
          </div>
          <div className="glass-card-static p-3 rounded-xl text-center">
            <p className="text-xl font-bold text-[#A78BFA]">50,000</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">Requests / day</p>
          </div>
          <div className="glass-card-static p-3 rounded-xl text-center">
            <p className="text-xl font-bold text-[#22C55E]">10 MB</p>
            <p className="text-[11px] text-[var(--color-text-muted)]">Max payload size</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Integrations Tab ─── */
function IntegrationsTab() {
  const [connected, setConnected] = useState({ meta: true, ga4: true });
  const [showAdminModal, setShowAdminModal] = useState(false);

  const handleToggle = id => {
    if (!connected[id]) {
      setShowAdminModal(true);
      return;
    }
    setConnected(prev => ({ ...prev, [id]: false }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {showAdminModal && <AdminRestrictionModal open={showAdminModal} onClose={() => setShowAdminModal(false)} />}

      <GlassCard>
        <SectionTitle>Connected Services</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INTEGRATIONS.map(int => (
            <div
              key={int.id}
              className="glass-card-static p-4 rounded-xl flex items-center gap-4 group hover:bg-white/[0.02] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${int.color}15`, color: int.color }}
              >
                <Puzzle size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-white">{int.name}</p>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-white/[0.05] text-[var(--color-text-muted)]">
                    {int.category}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)] truncate">{int.desc}</p>
              </div>
              <button
                onClick={() => handleToggle(int.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all flex-shrink-0 ${
                  connected[int.id]
                    ? 'bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20'
                    : 'bg-[#2563EB]/10 text-[#60A5FA] hover:bg-[#2563EB]/20'
                }`}
              >
                {connected[int.id] ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ─── Main Page ─── */
const TAB_COMPONENTS = {
  profile: ProfileTab,
  workspace: WorkspaceTab,
  theme: ThemeTab,
  notifications: NotificationsTab,
  security: SecurityTab,
  apikeys: APIKeysTab,
  integrations: IntegrationsTab,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Manage your account, workspace & integrations</p>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
        {SUB_TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[#2563EB]/15 text-[#60A5FA] shadow-[0_0_12px_rgba(37,99,235,0.15)]'
                  : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <ActiveComponent />
    </div>
  );
}