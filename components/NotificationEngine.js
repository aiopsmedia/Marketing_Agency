'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Bell, X } from 'lucide-react';

const messages = [
  { text: 'New lead captured from Meta Ads campaign', type: 'lead', color: '#22C55E' },
  { text: 'Campaign "Admissions Push" performing 23% above average', type: 'campaign', color: '#2563EB' },
  { text: 'Budget threshold reached for Summer Camp campaign', type: 'budget', color: '#F59E0B' },
  { text: 'Instagram post published successfully', type: 'post', color: '#22C55E' },
  { text: 'New WhatsApp inquiry from DPS Bangalore', type: 'message', color: '#7C3AED' },
  { text: 'Client Sunrise Academy approved new campaign', type: 'client', color: '#22C55E' },
  { text: 'Email open rate exceeded 35% this week', type: 'email', color: '#2563EB' },
  { text: 'SEO ranking improved for 5 keywords', type: 'seo', color: '#22C55E' },
  { text: 'Website traffic increased by 45% today', type: 'traffic', color: '#7C3AED' },
  { text: 'Lead score updated for 20 contacts', type: 'lead', color: '#3B82F6' },
  { text: 'New subscriber joined email list', type: 'email', color: '#2563EB' },
  { text: 'Landing page converted 12 new leads', type: 'landing', color: '#22C55E' },
  { text: 'Team task completed by Priya Sharma', type: 'team', color: '#22C55E' },
  { text: 'Campaign ROAS reached 4.5x', type: 'ads', color: '#2563EB' },
  { text: 'Monthly report ready for download', type: 'report', color: '#F59E0B' },
  { text: 'AI content generated for 5 social posts', type: 'content', color: '#7C3AED' },
  { text: '25 new WhatsApp inquiries received today', type: 'whatsapp', color: '#22C55E' },
  { text: 'Meta Ads CTR improved to 4.2%', type: 'ads', color: '#2563EB' },
];

export default function NotificationEngine({ onNotificationsUpdate }) {
  const [toasts, setToasts] = useState([]);
  const [recentList, setRecentList] = useState([]);
  const idRef = useRef(0);

  const addNotification = useCallback(() => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    const id = ++idRef.current;
    const notif = { ...msg, id, time: 'Just now', timeAgo: Date.now() };
    setRecentList(prev => [notif, ...prev].slice(0, 20));
    setToasts(prev => [...prev, notif].slice(-3));
    if (onNotificationsUpdate) {
      setRecentList(prev => { onNotificationsUpdate(prev); return prev; });
    }
    setTimeout(() => setToasts(prev => prev.filter(n => n.id !== id)), 5000);
  }, [onNotificationsUpdate]);

  useEffect(() => {
    const t = setInterval(addNotification, 6000 + Math.random() * 8000);
    const initial = setTimeout(addNotification, 2000);
    return () => { clearInterval(t); clearTimeout(initial); };
  }, [addNotification]);

  useEffect(() => {
    if (onNotificationsUpdate) onNotificationsUpdate(recentList);
  }, [recentList, onNotificationsUpdate]);

  return (
    <div className="fixed top-20 right-4 z-[90] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: '380px' }}>
      {toasts.map(n => (
        <div
          key={n.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl animate-slideInRight"
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${n.color}20` }}>
            <Bell size={14} style={{ color: n.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-white leading-snug truncate">{n.text}</p>
            <p className="text-[10px] text-[var(--color-text-muted)]">Just now</p>
          </div>
          <button
            onClick={() => setToasts(prev => prev.filter(t => t.id !== n.id))}
            className="w-6 h-6 rounded-md flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
          >
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
