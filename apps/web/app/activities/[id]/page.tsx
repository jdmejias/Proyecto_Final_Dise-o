import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getActivityById } from '@/lib/api';
import { MapPin, Calendar, Users, ArrowLeft } from 'lucide-react';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ActivityDetailPage({ params }: Props) {
  const { id } = await params;
  const activity = await getActivityById(id);

  return (
    <div className="page-shell-narrow">
      <div className="mb-6">
        <Link href="/activities" className="btn btn-ghost !px-4 !min-h-[40px] text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Volver al listado
        </Link>
      </div>

      <article className="card overflow-hidden p-0 border-[#e4dff5]">
        <div className="relative h-72 md:h-96 w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5f27cd] to-[#7c3aed]" />
          <Image src="/images/events/event-1.jpg" alt="Actividad" fill className="object-cover mix-blend-overlay opacity-50" />
          <div className="absolute top-6 left-6">
            <span className="badge bg-white text-[#5f27cd] shadow-md px-4 py-2 font-black text-sm">{activity.category?.name ?? 'General'}</span>
          </div>
        </div>
        
        <div className="p-8 md:p-10">
          <h1 className="text-3xl md:text-4xl font-black text-[#1e1b26] mb-4">{activity.title}</h1>
          
          <div className="flex flex-wrap gap-6 border-y border-[#f0ecfa] py-5 mb-8">
            <div className="flex items-center gap-2 text-[#6b6080]">
              <Calendar className="w-5 h-5 text-[#5f27cd]" />
              <span className="font-semibold text-[#1e1b26]">
                {activity.startAt ? format(new Date(activity.startAt), "EEEE d 'de' MMMM, h:mm a", { locale: es }) : 'Fecha no especificada'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#6b6080]">
              <MapPin className="w-5 h-5 text-[#0a8f5c]" />
              <span className="font-semibold text-[#1e1b26]">{activity.city ?? 'Varias ciudades'}</span>
            </div>
             <div className="flex items-center gap-2 text-[#6b6080]">
              <Users className="w-5 h-5 text-[#e07b00]" />
              <span className="font-semibold text-[#1e1b26]">{activity.mode === 'VIRTUAL' ? 'Virtual' : activity.mode === 'PRESENTIAL' ? 'Presencial' : 'Hibrido'}</span>
            </div>
          </div>

          <div className="text-[#42394f] text-[1.1rem] leading-relaxed mb-8">
            <p>{activity.description}</p>
          </div>

          <div className="panel-section bg-[#f7f5f2] border-none mb-10 pb-6 pt-6 px-6">
            <p className="font-bold text-[#1e1b26] mb-3 text-sm uppercase tracking-wider text-[#9b93b0]">Organiza:</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                {activity.organizer?.fullName?.charAt(0) ?? 'A'}
              </div>
              <p className="font-bold text-[#1e1b26]">{activity.organizer?.fullName ?? 'Aliado Club 55+'}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/calendar" className="btn btn-primary flex-1 text-[1.1rem]">
              Inscribirme sin costo
            </Link>
            <Link href={`/activities/${activity.id}/edit`} className="btn btn-secondary flex-1 text-[1.1rem]">
              Editar actividad
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
