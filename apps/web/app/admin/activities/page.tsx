"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { approveAdminActivity, getAdminActivities } from '@/lib/api';
import { Activity } from '@/types/api';
import { Calendar, Search, MapPin, CheckCircle, XCircle } from 'lucide-react';

export default function AdminActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getAdminActivities()
      .then((result) => setActivities(result))
      .catch(() => setError('No se pudo cargar la lista de actividades.'))
      .finally(() => setLoading(false));
  }, []);

  async function onApprove(activity: Activity) {
    try {
      const updated = await approveAdminActivity(activity.id, !activity.approved);
      setActivities((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } catch {
      setError('No se pudo actualizar el estado de aprobacion.');
    }
  }

  const filtered = activities.filter(a => !query || a.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="page-shell">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-[#dbeafe] rounded-2xl flex items-center justify-center shadow-sm">
          <Calendar className="w-6 h-6 text-[#0e6fcc]" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Revision de Actividades</h1>
          <p className="text-[#6b6080]">Control de calidad de actividades creadas por aliados.</p>
        </div>
      </div>

      <div className="panel-section mb-6">
        <div className="relative">
          <Search className="w-5 h-5 text-[#9b93b0] absolute left-4 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Buscar actividad..." value={query} onChange={(e) => setQuery(e.target.value)} className="input-modern pl-12 !min-h-[46px]" />
        </div>
      </div>

      {error && <div className="alert alert-danger mb-6">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2">
        {loading ? (
          [...Array(4)].map((_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)
        ) : filtered.length === 0 ? (
          <div className="col-span-full text-center py-10 text-[#9b93b0]">
            <p className="font-semibold">No se encontraron actividades.</p>
          </div>
        ) : (
          filtered.map((activity) => (
            <div key={activity.id} className="panel-section group hover:border-[#0e6fcc] transition-all p-5">
              <div className="flex justify-between items-start mb-3 gap-4">
                <h3 className="font-bold text-[#1e1b26] text-lg leading-tight">{activity.title}</h3>
                <span className={`badge flex-shrink-0 ${activity.approved ? 'badge-success' : 'badge-warning'}`}>
                  {activity.approved ? 'Aprobada' : 'Pendiente'}
                </span>
              </div>
              <p className="text-[#6b6080] text-sm flex items-center gap-1.5 mb-4">
                <MapPin className="w-4 h-4" /> {activity.city ?? 'Varias ciudades'}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#f0ecfa]">
                <button type="button" onClick={() => onApprove(activity)} className={`btn btn-sm ${activity.approved ? 'bg-white border-[#f0ecfa] text-[#6b6080] hover:text-[#e07b00] hover:border-[#e07b00]' : 'bg-[#0a8f5c] text-white hover:bg-[#08734a]'}`}>
                  {activity.approved ? <><XCircle className="w-4 h-4" /> Quitar aprobacion</> : <><CheckCircle className="w-4 h-4" /> Aprobar</>}
                </button>
                <Link href={`/activities/${activity.id}/edit`} className="btn btn-sm bg-[#f7f5f2] text-[#42394f] hover:bg-[#e4dff5]">
                  Ver detalle
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
