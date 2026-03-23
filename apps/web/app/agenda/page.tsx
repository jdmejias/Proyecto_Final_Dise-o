import Link from 'next/link';
import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';
import { getMyAgenda } from '@/lib/api';

export default async function AgendaAliasPage() {
  const agenda = await getMyAgenda().catch(() => []);
  const today = new Date().toDateString();
  const todayItems = agenda.filter((item) => new Date(item.startsAt).toDateString() === today);
  const upcomingItems = agenda.filter((item) => new Date(item.startsAt).toDateString() !== today).slice(0, 3);

  return (
    <div className="space-y-6">
      <SectionTitle title="Agenda semanal" subtitle="Resumen ejecutivo para mostrar compromisos de la semana en una sola vista." />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h3 className="text-xl font-black text-[var(--heading)]">Hoy</h3>
          {todayItems.length > 0 ? (
            todayItems.map((item) => (
              <p key={item.id} className="mt-2 text-[var(--muted)]">
                {new Date(item.startsAt).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })} - {item.title}
              </p>
            ))
          ) : (
            <p className="mt-2 text-[var(--muted)]">Sin actividades para hoy.</p>
          )}
        </Card>
        <Card variant="soft">
          <h3 className="text-xl font-black text-[var(--heading)]">Proximos dias</h3>
          {upcomingItems.length > 0 ? (
            upcomingItems.map((item) => (
              <p key={item.id} className="mt-2 text-[var(--muted)]">
                {new Date(item.startsAt).toLocaleDateString('es-CO')} - {item.title}
              </p>
            ))
          ) : (
            <p className="mt-2 text-[var(--muted)]">No hay compromisos proximos en agenda.</p>
          )}
        </Card>
      </div>
      <Link href="/calendar" className="inline-flex btn-primary">
        Abrir calendario completo
      </Link>
    </div>
  );
}
