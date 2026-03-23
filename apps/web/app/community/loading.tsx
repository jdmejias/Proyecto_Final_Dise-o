import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function CommunityLoading() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Comunidad" subtitle="Cargando conversaciones y recomendaciones recientes..." />
      <p className="status-note">Enseguida veras publicaciones con comentarios y reacciones de la comunidad.</p>
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="skeleton-block h-28">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
