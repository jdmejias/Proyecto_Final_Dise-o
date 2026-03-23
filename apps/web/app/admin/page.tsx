import Link from 'next/link';
import { getAdminMetrics } from '@/lib/api';
import { Users, Activity, Calendar, MessageSquare, ChevronRight, Shield, TrendingUp } from 'lucide-react';

export default async function AdminPage() {
  const metrics = await getAdminMetrics().catch(() => ({ users: 0, activities: 0, registrations: 0, posts: 0 }));

  const cards = [
    { label: 'Usuarios', value: metrics.users, icon: Users, color: 'text-[#5f27cd]', bg: 'bg-[#ede8fb]', href: '/admin/users' },
    { label: 'Actividades', value: metrics.activities, icon: Activity, color: 'text-[#0e6fcc]', bg: 'bg-[#dbeafe]', href: '/admin/activities' },
    { label: 'Inscripciones', value: metrics.registrations, icon: Calendar, color: 'text-[#0a8f5c]', bg: 'bg-[#d0f5e8]', href: '/admin/activities' },
    { label: 'Publicaciones', value: metrics.posts, icon: MessageSquare, color: 'text-[#e07b00]', bg: 'bg-[#fff3d6]', href: '/admin/posts' },
  ];

  const sections = [
    { href: '/admin/users', title: 'Gestionar Usuarios', desc: 'Revisa y administra todos los miembros de la plataforma.', icon: Users, color: 'text-[#5f27cd]', bg: 'bg-[#ede8fb]' },
    { href: '/admin/activities', title: 'Revisar Actividades', desc: 'Aprueba, rechaza y gestiona las actividades publicadas.', icon: Activity, color: 'text-[#0e6fcc]', bg: 'bg-[#dbeafe]' },
    { href: '/admin/posts', title: 'Moderar Publicaciones', desc: 'Supervisa el contenido de la comunidad y toma decisiones.', icon: MessageSquare, color: 'text-[#0a8f5c]', bg: 'bg-[#d0f5e8]' },
  ];

  return (
    <div className="page-shell">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] rounded-2xl flex items-center justify-center shadow-md">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Panel Administrativo</h1>
          <p className="text-[#6b6080]">Supervisa usuarios, actividades y convivencia de la comunidad.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="stat-card group hover:border-[#5f27cd] border-2 border-transparent transition-all">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${card.bg} ${card.color}`}>
              <card.icon className="w-6 h-6" />
            </div>
            <p className="text-4xl font-black text-[#1e1b26]">{card.value}</p>
            <p className="text-sm font-semibold text-[#9b93b0] mt-1 uppercase tracking-wide">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-[#5f27cd]" />
          <h2 className="text-xl font-bold text-[#1e1b26]">Acciones de gestion</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="panel-section group hover:border-[#5f27cd] hover:shadow-md transition-all border-2 border-transparent">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${s.bg} ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-[#1e1b26] mb-1.5">{s.title}</h3>
              <p className="text-sm text-[#6b6080] leading-relaxed">{s.desc}</p>
              <div className="flex items-center gap-1 mt-4 text-sm font-bold text-[#5f27cd] opacity-0 group-hover:opacity-100 transition-opacity">
                Ir al modulo <ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
