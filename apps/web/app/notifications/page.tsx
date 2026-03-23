'use client';

import { useState, useEffect } from 'react';
import { getNotifications, markNotificationRead } from '@/lib/api';
import { Bell, Check, BellOff } from 'lucide-react';

type Notif = { id: string; title: string; message: string; type: string; isRead: boolean; createdAt: string };

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Ahora';
  if (m < 60) return m + ' min';
  const h = Math.floor(m / 60);
  if (h < 24) return h + 'h';
  return Math.floor(h / 24) + 'd';
}

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNotifications().then((data) => setNotifs(data as Notif[])).catch(() => setNotifs([])).finally(() => setLoading(false));
  }, []);

  async function markRead(id: string) {
    await markNotificationRead(id).catch(() => {});
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n));
  }

  async function markAllRead() {
    const unread = notifs.filter((n) => !n.isRead);
    await Promise.all(unread.map((n) => markNotificationRead(n.id).catch(() => {})));
    setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }

  const unreadCount = notifs.filter((n) => !n.isRead).length;

  if (loading) {
    return (
      <div className="page-shell-narrow">
        <div className="skeleton h-10 w-48 rounded-xl mb-6" />
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl mb-3" />)}
      </div>
    );
  }

  return (
    <div className="page-shell-narrow">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Notificaciones</h1>
          {unreadCount > 0 && <p className="text-[#6b6080] mt-1">{unreadCount} sin leer</p>}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn btn-ghost btn-sm flex items-center gap-2">
            <Check className="w-4 h-4" /> Marcar todas como leidas
          </button>
        )}
      </div>

      {notifs.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-[#f7f4fe] rounded-full flex items-center justify-center mx-auto mb-5">
            <BellOff className="w-10 h-10 text-[#9b93b0]" />
          </div>
          <h3 className="text-xl font-bold text-[#1e1b26] mb-2">Sin notificaciones</h3>
          <p className="text-[#6b6080]">Cuando recibas notificaciones apareceran aqui.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {notifs.map((n) => (
            <div
              key={n.id}
              className={`flex items-start gap-4 p-5 rounded-2xl border transition-all cursor-pointer ${n.isRead ? 'bg-white border-[#f0ecfa]' : 'bg-[#f7f4fe] border-[#5f27cd] shadow-sm'}`}
              onClick={() => !n.isRead && markRead(n.id)}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${n.isRead ? 'bg-[#f7f5f2] text-[#9b93b0]' : 'bg-[#5f27cd] text-white'}`}>
                <Bell className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-[#1e1b26]">{n.title}</p>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-[#9b93b0]">{timeAgo(n.createdAt)}</span>
                    {!n.isRead && <span className="w-2.5 h-2.5 rounded-full bg-[#5f27cd]" />}
                  </div>
                </div>
                <p className="text-sm text-[#6b6080] mt-0.5 leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
