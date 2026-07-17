'use client';
import { useState, useCallback, useEffect } from 'react';
import Sidebar, { MobileSidebar } from './Sidebar';
import Header from './Header';
import NotificationEngine from './NotificationEngine';

export default function ClientLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleNotificationsUpdate = useCallback((list) => {
    setNotifications([...list]);
  }, []);

  const marginLeft = isDesktop ? (collapsed ? 72 : 260) : 0;

  return (
    <div className="relative z-10">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="min-h-screen transition-all duration-300" style={{ marginLeft }}>
        <Header onMenuToggle={() => setMobileOpen(!mobileOpen)} recentNotifications={notifications} />
        <main className="p-4 lg:p-6 page-enter">
          {children}
        </main>
      </div>
      <NotificationEngine onNotificationsUpdate={handleNotificationsUpdate} />
    </div>
  );
}
