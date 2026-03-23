import Link from 'next/link';
import { WeekGrid } from '@/components/calendar/week-grid';
import { getMyAgenda } from '@/lib/api';
import { Calendar, Bell, Search } from 'lucide-react';

export default async function CalendarPage() {
  const agenda = await getMyAgenda().catch(() => []);

  return (
    <div className="page-shell">
      <div className="mb-8">
        <div className="badge badge-brand mb-3">Mi Agenda</div>
        <h1 className="text-3xl font-black text-[#1e1b26] mb-2">Calendario Personal</h1>
        <p className="text-[#6b6080]">Organiza tu semana con recordatorios y acceso rapido a tus proximas actividades de Club 55+.</p>
      </div>

      <div className="mb-8">
        <WeekGrid items={agenda} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="panel-section bg-gradient-to-br from-[#f7f4fe] to-[#ebe4ff] border-none shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white text-[#5f27cd] flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-[#1e1b26]">Resumen</h3>
          </div>
          <p className="text-[#42394f] leading-relaxed">
            {agenda.length > 0
              ? `Tienes ${agenda.length} actividades programadas proximamente. Preparate para disfrutar!`
              : 'No tienes recordatorios activos en este momento. Explora el catalogo para unirte a nuevas experiencias.'}
          </p>
        </div>

        <div className="panel-section">
          <h3 className="text-xl font-bold text-[#1e1b26] mb-4">Accesos rapidos</h3>
          <div className="flex flex-col gap-3">
            <Link href="/activities" className="btn btn-primary justify-start gap-3 !px-5">
              <Search className="w-5 h-5" /> Explorar actividades disponibles
            </Link>
            <Link href="/notifications" className="btn btn-secondary justify-start gap-3 !px-5">
              <Bell className="w-5 h-5" /> Revisar mis notificaciones
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
