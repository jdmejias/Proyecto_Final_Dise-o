import Link from 'next/link';
import { getMyProfile, getMyRegisteredActivities, getNotifications } from '@/lib/api';
import { Calendar, Activity, Bell, Users, ArrowRight, Plus, MapPin, Clock } from 'lucide-react';

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  catch { return d; }
}

export default async function DashboardPage() {
  const [profile, registrations, notifications] = await Promise.all([
    getMyProfile().catch(() => null),
    getMyRegisteredActivities().catch(() => []),
    getNotifications().catch(() => []),
  ]);

  const firstName = profile?.fullName?.split(' ')[0] ?? 'Bienvenido';
  const unread = notifications.filter((n) => !n.isRead).length;
  const upcomingRegs = registrations.slice(0, 3);

  return (
    <div className="page-shell">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] rounded-[2rem] p-8 lg:p-10 text-white relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e07b00]/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <p className="text-white/70 font-semibold uppercase tracking-wider text-sm mb-2">Hola de nuevo</p>
          <h1 className="text-3xl lg:text-4xl font-black mb-3">{firstName}</h1>
          <p className="text-white/75 text-[1.05rem] leading-relaxed max-w-lg">
            Esta es tu comunidad digital. Descubre actividades, conecta con personas y organiza tu semana.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/activities" className="btn bg-white text-[#5f27cd] font-bold !px-6 !min-h-[44px] hover:bg-gray-50 transition-all">
              <Activity className="w-4 h-4" /> Explorar Actividades
            </Link>
            <Link href="/community" className="btn bg-white/15 text-white border border-white/25 !px-6 !min-h-[44px] hover:bg-white/25 transition-all">
              <Users className="w-4 h-4" /> Ver Comunidad
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="stat-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#ede8fb] rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#5f27cd]" />
            </div>
            <span className="text-sm font-semibold text-[#9b93b0] uppercase tracking-wide">Actividades</span>
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">{registrations.length}</p>
          <p className="text-sm text-[#9b93b0] mt-1">inscritas en total</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#dbeafe] rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#0e6fcc]" />
            </div>
            <span className="text-sm font-semibold text-[#9b93b0] uppercase tracking-wide">Proximas</span>
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">{upcomingRegs.length}</p>
          <p className="text-sm text-[#9b93b0] mt-1">en tu agenda</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#ffe4e4] rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#d62d2d]" />
            </div>
            <span className="text-sm font-semibold text-[#9b93b0] uppercase tracking-wide">Notificaciones</span>
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">{unread}</p>
          <p className="text-sm text-[#9b93b0] mt-1">sin leer</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#d0f5e8] rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-[#0a8f5c]" />
            </div>
            <span className="text-sm font-semibold text-[#9b93b0] uppercase tracking-wide">Comunidad</span>
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">+5k</p>
          <p className="text-sm text-[#9b93b0] mt-1">miembros activos</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Registrations */}
        <div className="lg:col-span-2">
          <div className="panel-section">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1e1b26]">Mis proximas actividades</h2>
              <Link href="/activities" className="text-sm text-[#5f27cd] font-bold hover:underline flex items-center gap-1">
                Ver todas <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {upcomingRegs.length > 0 ? (
              <div className="flex flex-col gap-3">
                {upcomingRegs.map((reg) => (
                  <div key={reg.id} className="flex items-center gap-4 p-4 bg-[#f7f5f2] rounded-2xl border border-[#e4dff5] hover:border-[#5f27cd] transition-colors">
                    <div className="w-12 h-12 bg-[#5f27cd] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#1e1b26] truncate">{(reg as Record<string, unknown> & { activity?: { title?: string } }).activity?.title ?? 'Actividad'}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-[#9b93b0] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDate((reg as Record<string, unknown> & { activity?: { startAt?: string } }).activity?.startAt ?? '')}
                        </span>
                        <span className="text-xs text-[#9b93b0] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {(reg as Record<string, unknown> & { activity?: { city?: string } }).activity?.city ?? 'Sin ciudad'}
                        </span>
                      </div>
                    </div>
                    <span className="badge">
                      {reg.status === 'REGISTERED' ? 'Inscrito' : reg.status === 'WAITLIST' ? 'Lista espera' : reg.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#f7f4fe] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-8 h-8 text-[#9b93b0]" />
                </div>
                <p className="text-[#6b6080] font-semibold mb-2">Aun no te has inscrito en ninguna actividad</p>
                <p className="text-sm text-[#9b93b0] mb-5">Explora la agenda y encuentra algo que te guste.</p>
                <Link href="/activities" className="btn btn-primary !min-h-[44px] !px-6">
                  <Plus className="w-4 h-4" /> Explorar actividades
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="flex flex-col gap-4">
          <div className="panel-section">
            <h3 className="text-lg font-bold text-[#1e1b26] mb-4">Acciones rapidas</h3>
            <div className="flex flex-col gap-2.5">
              {[
                { href: '/activities', label: 'Explorar actividades', icon: Activity, color: 'text-[#5f27cd] bg-[#ede8fb]' },
                { href: '/community/create', label: 'Crear publicacion', icon: Plus, color: 'text-[#0a8f5c] bg-[#d0f5e8]' },
                { href: '/calendar', label: 'Ver mi agenda', icon: Calendar, color: 'text-[#0e6fcc] bg-[#dbeafe]' },
                { href: '/notifications', label: 'Notificaciones', icon: Bell, color: 'text-[#d62d2d] bg-[#ffe4e4]' },
                { href: '/profile', label: 'Mi perfil', icon: Users, color: 'text-[#e07b00] bg-[#fff3d6]' },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-[#f7f4fe] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0">
                    <action.icon className="w-4 h-4" />
                  </div>
                  <span className="font-semibold text-[#42394f] group-hover:text-[#5f27cd] transition-colors">{action.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#9b93b0] ml-auto group-hover:translate-x-1 group-hover:text-[#5f27cd] transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {unread > 0 && (
            <div className="panel-section border-l-4 border-[#5f27cd]">
              <div className="flex items-center gap-2 mb-2">
                <Bell className="w-5 h-5 text-[#5f27cd]" />
                <span className="font-bold text-[#1e1b26]">{unread} notificaciones nuevas</span>
              </div>
              <p className="text-sm text-[#6b6080] mb-3">Tienes mensajes sin leer en tu bandeja.</p>
              <Link href="/notifications" className="btn btn-secondary !min-h-[40px] !text-sm w-full">
                Ver notificaciones
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
