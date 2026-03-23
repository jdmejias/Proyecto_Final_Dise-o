import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function CalendarLoading() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Agenda personal" subtitle="Organizando tu semana con actividades y recordatorios..." />
      <p className="status-note">Este modulo sincroniza actividades, alertas y tareas personales para una vista clara.</p>
      <div className="grid gap-3 md:grid-cols-7">
        {Array.from({ length: 7 }).map((_, index) => (
          <Card key={index} className="skeleton-block h-32">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
