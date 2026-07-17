'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Sparkles, PenTool, Calendar, Share2, Megaphone,
  Users, UserPlus, MessageCircle, Mail, Globe, Search, BarChart3,
  Palette, Image, Zap, FileText, Building2, UsersRound, Settings,
  CreditCard, HelpCircle, Phone, ChevronDown, ChevronRight, Menu,
  X, BookOpen, Target
} from 'lucide-react';

const navSections = [
  { label: 'Overview', items: [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  ]},
  { label: 'AI & Content', items: [
    { name: 'AI Assistant', path: '/ai-assistant', icon: Sparkles },
    { name: 'Content Studio', path: '/content-studio', icon: PenTool },
    { name: 'Creative Studio', path: '/creative-studio', icon: Palette },
    { name: 'Brand Assets', path: '/brand-assets', icon: Image },
  ]},
  { label: 'Marketing', items: [
    { name: 'Campaign Planner', path: '/campaign-planner', icon: Target },
    { name: 'Social Media', path: '/social-media', icon: Share2 },
    { name: 'Ads Manager', path: '/ads-manager', icon: Megaphone },
    { name: 'Email Marketing', path: '/email-marketing', icon: Mail },
    { name: 'WhatsApp', path: '/whatsapp', icon: MessageCircle },
    { name: 'Landing Pages', path: '/landing-pages', icon: Globe },
  ]},
  { label: 'Sales & CRM', items: [
    { name: 'CRM', path: '/crm', icon: Users },
    { name: 'Leads', path: '/leads', icon: UserPlus },
    { name: 'AI Calling', path: '/ai-calling', icon: Phone },
  ]},
  { label: 'Intelligence', items: [
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'SEO Toolkit', path: '/seo-toolkit', icon: Search },
    { name: 'Reports', path: '/reports', icon: FileText },
  ]},
  { label: 'Operations', items: [
    { name: 'Automation', path: '/automation', icon: Zap },
    { name: 'Clients', path: '/clients', icon: Building2 },
    { name: 'Team', path: '/team', icon: UsersRound },
  ]},
  { label: 'System', items: [
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Billing', path: '/billing', icon: CreditCard },
    { name: 'Help Center', path: '/help', icon: HelpCircle },
  ]},
];

export default function Sidebar({ collapsed, onToggle }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <aside
        className={`hidden lg:flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300 ease-out ${
          collapsed ? 'w-[72px]' : 'w-[260px]'
        }`}
        style={{
          background: 'rgba(6, 10, 20, 0.85)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className={`flex items-center h-16 px-4 ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center bg-white">
            <img src="/logo.png" alt="Education Gateway" className="w-full h-full object-contain" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-[15px] font-bold text-white whitespace-nowrap tracking-tight">Education Gateway</h1>
              <p className="text-[10px] text-[var(--color-text-muted)] whitespace-nowrap">AI Marketing Platform</p>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
          {navSections.map((section) => (
            <div key={section.label}>
              {!collapsed && (
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-muted)] px-3 mb-2">
                  {section.label}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onMouseEnter={() => setHovered(item.path)}
                      onMouseLeave={() => setHovered(null)}
                      className={`flex items-center gap-3 rounded-xl transition-all duration-200 relative group ${
                        collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2'
                      } ${
                        isActive
                          ? 'bg-[#2563EB]/15 text-[#3B82F6]'
                          : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                      }`}
                      title={collapsed ? item.name : undefined}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#2563EB]" />
                      )}
                      <Icon size={18} className="flex-shrink-0" />
                      {!collapsed && (
                        <span className="text-[13px] font-medium whitespace-nowrap">{item.name}</span>
                      )}
                      {collapsed && hovered === item.path && (
                        <div className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[#1E293B] text-white text-xs font-medium whitespace-nowrap z-[60] shadow-xl border border-white/10">
                          {item.name}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-3 py-3 border-t border-white/[0.06]">
          <div className={`flex items-center gap-3 rounded-xl p-2 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-white flex-shrink-0">
              <img src="/logo.png" alt="AG" className="w-full h-full object-contain" />
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white truncate">Admin User</p>
                <p className="text-[10px] text-[var(--color-text-muted)] truncate">admin@edugateway.in</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <button
        onClick={onToggle}
        className="hidden lg:flex fixed top-4 left-0 z-[60] w-6 h-10 items-center justify-center rounded-r-lg bg-[#1E293B] border border-white/10 border-l-0 text-[var(--color-text-muted)] hover:text-white hover:bg-[#334155] transition-all"
        style={{ left: collapsed ? '72px' : '260px' }}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
      </button>
    </>
  );
}

export function MobileSidebar({ open, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" onClick={onClose}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <aside
            className="absolute left-0 top-0 bottom-0 w-[280px] flex flex-col animate-slideInLeft"
            style={{
              background: 'rgba(6, 10, 20, 0.95)',
              backdropFilter: 'blur(30px)',
              borderRight: '1px solid rgba(255,255,255,0.06)',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between h-16 px-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-white">
                  <img src="/logo.png" alt="Education Gateway" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h1 className="text-[15px] font-bold text-white tracking-tight">Education Gateway</h1>
                  <p className="text-[10px] text-[var(--color-text-muted)]">AI Marketing Platform</p>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
              {navSections.map((section) => (
                <div key={section.label}>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-muted)] px-3 mb-2">
                    {section.label}
                  </p>
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = pathname === item.path;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={onClose}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all relative ${
                            isActive
                              ? 'bg-[#2563EB]/15 text-[#3B82F6]'
                              : 'text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#2563EB]" />}
                          <Icon size={18} className="flex-shrink-0" />
                          <span className="text-[13px] font-medium">{item.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
