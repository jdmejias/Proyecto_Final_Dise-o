import Link from 'next/link';
import { SectionTitle } from '@/components/ui/section-title';
import { getActivityById } from '@/lib/api';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditActivityPage({ params }: Props) {
  const { id } = await params;
  const activity = await getActivityById(id);

  return (
    <div className="space-y-6">
      <SectionTitle title="Editar actividad" subtitle="Ajusta informacion antes de enviar para aprobacion administrativa." />
      <form className="rounded-3xl border border-[var(--border-soft)] bg-white p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <input defaultValue={activity.title} className="input-field" />
          <input defaultValue={activity.city} className="input-field" />
          <input defaultValue={activity.mode} className="input-field" />
          <input defaultValue={String(activity.capacity)} className="input-field" />
        </div>
        <textarea defaultValue={activity.description} className="input-field mt-4" rows={4} />
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/activities/${activity.id}`} className="btn-primary">
            Guardar y ver detalle
          </Link>
          <Link href="/providers/dashboard" className="btn-secondary">
            Volver al panel proveedor
          </Link>
        </div>
      </form>
    </div>
  );
}
