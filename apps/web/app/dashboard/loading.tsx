import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function DashboardLoading() {
  return (
    <div>
      <SectionTitle title="Mi dashboard" subtitle="Cargando resumen personal..." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="skeleton-block h-28">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
