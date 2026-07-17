'use client';
import { useState, useEffect, useCallback } from 'react';
import { Bell, Search, Menu, X, ChevronRight } from 'lucide-react';
import { formatDateTime } from '../lib/utils';

function NotificationPanel({ notifications, onClose }) {
  return (
    <div className="absolute right-0 top-full mt-2 w-[380px] max-h-[480px] overflow-hidden glass-card-static shadow-2xl z-[60] animate-scaleIn" onClick={e => e.stopPropagation()}>
      <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
        <h3 className="text-sm font-semibold text-white">Notifications</h3>
        <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
          <X size={16} />
        </button>
      </div>
      <div className="overflow-y-auto max-h-[400px]">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-[var(--color-text-muted)] text-sm">No notifications</div>
        ) : (
          notifications.map((n, i) => (
            <div key={i} className="flex items-start gap-3 p-4 border-b border-white/[0.04] hover:bg-white/[0.03] transition-all cursor-pointer">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${n.color}15`, color: n.color }}>
                <Bell size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-white leading-snug">{n.message}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{n.time}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function Header({ onMenuToggle, recentNotifications }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  const close = useCallback(() => setShowNotifications(false), []);

  return (
    <header className="sticky top-0 z-40 h-16 flex items-center justify-between px-4 lg:px-6" style={{ background: 'rgba(6,10,20,0.7)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex items-center gap-3">
        <button onClick={onMenuToggle} className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all">
          <Menu size={20} />
        </button>
        <div className="hidden md:flex items-center gap-2 text-[var(--color-text-muted)]">
          <span className="text-[11px]">{time}</span>
          <span className="text-[11px] opacity-30">|</span>
          <span className="text-[11px]">IST (UTC +5:30)</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-64 h-9 pl-9 pr-4 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[13px] text-white placeholder-[var(--color-text-muted)] outline-none focus:border-[#2563EB]/50 focus:bg-white/[0.08] transition-all"
          />
        </div>

        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative w-9 h-9 rounded-xl flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/[0.06] transition-all"
        >
          <Bell size={18} />
          {recentNotifications?.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[var(--color-danger)] text-[9px] font-bold text-white flex items-center justify-center">
              {recentNotifications.length > 9 ? '9+' : recentNotifications.length}
            </span>
          )}
        </button>

        <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-white cursor-pointer">
          <img src="/logo.png" alt="Education Gateway" className="w-full h-full object-contain" />
        </div>
      </div>

      {showNotifications && (
        <NotificationPanel notifications={recentNotifications || []} onClose={close} />
      )}
    </header>
  );
}
