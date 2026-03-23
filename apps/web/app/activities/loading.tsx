import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function ActivitiesLoading() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Actividades y eventos" subtitle="Estamos preparando el catalogo de actividades para ti..." />
      <p className="status-note">La carga suele tardar pocos segundos. Si hay demora, te mostraremos contenido de respaldo temporal.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="skeleton-block h-48">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
