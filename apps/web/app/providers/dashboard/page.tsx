import Link from 'next/link';
import { getProviderDashboard, getProviderProfile } from '@/lib/api';
import { Plus, Edit, CheckCircle, Clock } from 'lucide-react';

export default async function ProviderDashboardPage() {
  const [profileResult, activitiesResult] = await Promise.allSettled([getProviderProfile(), getProviderDashboard()]);
  const profile = profileResult.status === 'fulfilled' ? profileResult.value : null;
  const activities = activitiesResult.status === 'fulfilled' ? activitiesResult.value : [];
  
  const total = activities.length;
  const approved = activities.filter((item) => item.approved).length;
  const pending = total - approved;

  return (
    <div className="page-shell">
      <div className="mb-8">
        <div className="badge badge-brand mb-3">Panel de Aliado</div>
        <h1 className="text-3xl font-black text-[#1e1b26] mb-2">{profile?.organizationName ?? 'Perfil sin completar'}</h1>
        <div className="flex flex-wrap items-center gap-2">
           <p className="text-[#6b6080]">Gestiona tus actividades y visualiza tu impacto.</p>
           {profile?.verified && <span className="badge bg-[#e8f7f0] text-[#0a8f5c] border-none text-xs">Cuenta verificada</span>}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3 mb-8">
        <div className="card-prominent relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/20 rounded-full blur-2xl"></div>
          <p className="text-sm font-bold uppercase tracking-wider text-white/80 mb-1">Actividades creadas</p>
          <p className="text-4xl font-black text-white">{total}</p>
        </div>
        <div className="panel-section bg-white">
          <div className="flex justify-between items-start mb-1">
             <p className="text-sm font-bold uppercase tracking-wider text-[#9b93b0]">Aprobadas</p>
             <CheckCircle className="w-5 h-5 text-[#0a8f5c]" />
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">{approved}</p>
        </div>
        <div className="panel-section bg-white">
          <div className="flex justify-between items-start mb-1">
             <p className="text-sm font-bold uppercase tracking-wider text-[#9b93b0]">Pendientes</p>
             <Clock className="w-5 h-5 text-[#e07b00]" />
          </div>
          <p className="text-4xl font-black text-[#1e1b26]">{pending}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="panel-section bg-[#f7f4fe] border-none">
          <h3 className="text-xl font-bold text-[#1e1b26] mb-2">Gestion de actividades</h3>
          <p className="text-[#42394f] mb-6 leading-relaxed">Crea nuevas experiencias para la comunidad 55+ o gestiona tus borradores y actividades existentes.</p>
          
          <div className="flex flex-col gap-3">
            <Link href="/activities/create" className="btn btn-primary justify-start gap-3">
              <Plus className="w-5 h-5" /> Sugerir nueva actividad
            </Link>
            {activities[0] && (
              <Link href={`/activities/${activities[0].id}/edit`} className="btn btn-secondary justify-start gap-3 bg-white">
                <Edit className="w-5 h-5" /> Editar ultima actividad
              </Link>
            )}
          </div>
        </div>

        <div className="panel-section bg-[#f7f5f2] border-none">
          <h3 className="text-xl font-bold text-[#1e1b26] mb-2">Flujo de aprobacion sugerido</h3>
          <p className="text-[#42394f] mb-6 leading-relaxed">
            1. Sugerir actividad con toda la informacion.<br/>
            2. Revision de seguridad e inclusion por parte de Club 55+.<br/>
            3. Publicacion en el catalogo para toda la comunidad.
            {profile?.phone && <><br/>Contacto registrado: <strong>{profile.phone}</strong></>}
          </p>
          <Link href="/admin/activities" className="btn btn-secondary justify-start gap-3 bg-white">
            Ir a gestion administrativa
          </Link>
        </div>
      </div>
    </div>
  );
}
