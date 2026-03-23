import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function NotificationsLoading() {
  return (
    <div>
      <SectionTitle title="Notificaciones" subtitle="Cargando novedades y recordatorios..." />
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="skeleton-block h-24">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
