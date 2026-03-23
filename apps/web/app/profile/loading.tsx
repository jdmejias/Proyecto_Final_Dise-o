import { SectionTitle } from '@/components/ui/section-title';
import { Card } from '@/components/base/card';

export default function ProfileLoading() {
  return (
    <div>
      <SectionTitle title="Mi perfil" subtitle="Cargando informacion de perfil..." />
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <Card key={index} className="h-40 animate-pulse bg-[#f4edff]">
            <div />
          </Card>
        ))}
      </div>
    </div>
  );
}
