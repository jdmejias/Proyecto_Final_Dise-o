import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Activity } from '@/types/api';
import { Badge } from '@/components/base/badge';
import { Calendar, MapPin } from 'lucide-react';

export function ActivityCard({ activity }: { activity: Activity }) {
  const isVirtual = activity.mode?.toLowerCase().includes('virtual');
  const imageByMode = isVirtual ? '/images/events/event-4.jpg' : '/images/events/event-2.jpg';

  return (
    <article className="card-modern interactive flex flex-col p-0">
      <div className="relative h-56 w-full">
        <Image src={imageByMode} alt={`Imagen de ${activity.title}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute top-4 left-4">
          <Badge variant="brand">{activity.category?.name ?? 'General'}</Badge>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-[#2b2738] mb-3 line-clamp-2">{activity.title}</h3>
        <p className="text-lg text-gray-600 line-clamp-3 mb-6 flex-1">{activity.description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <Calendar className="w-5 h-5 text-[#d97706]" />
            {format(new Date(activity.startAt), "EEEE d 'de' MMMM, h:mm a", { locale: es })}
          </div>
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <MapPin className="w-5 h-5 text-[#d97706]" />
            {activity.city} &bull; {activity.mode}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
          <div className="text-sm font-bold text-gray-500">
            {activity._count?.registrations ?? 0}/{activity.capacity} cupos
          </div>
          <Link
            href={`/activities/${activity.id}`}
            className="btn btn-primary !min-h-[44px] !text-lg !px-6"
          >
            Ver Detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
