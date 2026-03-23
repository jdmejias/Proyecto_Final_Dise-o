import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function AdminLoading() {
  return (
    <div>
      <SectionTitle title="Panel administrativo" subtitle="Cargando metricas y paneles..." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="h-28 animate-pulse bg-[#f4edff]">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
