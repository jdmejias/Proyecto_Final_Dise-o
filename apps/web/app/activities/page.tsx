import Link from 'next/link';
import { getActivities, getCategories } from '@/lib/api';
import { ActivityCard } from '@/components/ui/activity-card';
import { Plus, Search } from 'lucide-react';

export default async function ActivitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; categoryId?: string; mode?: string; q?: string }>;
}) {
  const params = await searchParams;
  const [activities, categories] = await Promise.all([
    getActivities(params).catch(() => []),
    getCategories().catch(() => []),
  ]);

  const modes = [
    { value: '', label: 'Todos los formatos' },
    { value: 'PRESENTIAL', label: 'Presencial' },
    { value: 'VIRTUAL', label: 'Virtual' },
    { value: 'HYBRID', label: 'Hibrido' },
  ];

  return (
    <div className="page-shell">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="badge badge-brand mb-3">Descubre</div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Actividades y Talleres</h1>
          <p className="text-[#6b6080] mt-1">Encuentra opciones por ciudad, categora o formato.</p>
        </div>
        <Link href="/activities/create" className="btn btn-primary !px-6 whitespace-nowrap">
          <Plus className="w-5 h-5" /> Sugerir Actividad
        </Link>
      </div>

      {/* Filters */}
      <div className="panel-section mb-7">
        <form method="GET" className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="w-5 h-5 text-[#9b93b0] absolute left-4 top-1/2 -translate-y-1/2" />
            <input name="q" type="text" defaultValue={params.q ?? ''} placeholder="Buscar actividades..."
              className="input-modern pl-12 !min-h-[46px]" />
          </div>
          <select name="mode" defaultValue={params.mode ?? ''} className="input-modern !min-h-[46px] !w-auto">
            {modes.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
          {categories.length > 0 && (
            <select name="categoryId" defaultValue={params.categoryId ?? ''} className="input-modern !min-h-[46px] !w-auto">
              <option value="">Todas las categorias</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          )}
          <input name="city" type="text" defaultValue={params.city ?? ''} placeholder="Ciudad..." className="input-modern !min-h-[46px] !w-40" />
          <button type="submit" className="btn btn-primary !min-h-[46px] !px-6">Buscar</button>
          {(params.q || params.mode || params.categoryId || params.city) && (
            <Link href="/activities" className="btn btn-ghost !min-h-[46px] !px-5">Limpiar</Link>
          )}
        </form>
      </div>

      {/* Grid */}
      {activities.length > 0 ? (
        <>
          <p className="text-sm text-[#9b93b0] font-semibold mb-5">{activities.length} actividades encontradas</p>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-[#f7f4fe] rounded-full flex items-center justify-center mx-auto mb-5">
            <Search className="w-10 h-10 text-[#9b93b0]" />
          </div>
          <h3 className="text-xl font-bold text-[#1e1b26] mb-2">No encontramos actividades</h3>
          <p className="text-[#6b6080] mb-6">Prueba con otros filtros o sin filtros para ver todas las opciones.</p>
          <Link href="/activities" className="btn btn-primary !px-8">Ver todas las actividades</Link>
        </div>
      )}
    </div>
  );
}
