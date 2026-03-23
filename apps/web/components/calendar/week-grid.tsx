import { addDays, format, startOfWeek } from 'date-fns';
import { es } from 'date-fns/locale';
import { AgendaItem } from '@/types/api';

const notes = ['Caminata suave', 'Clase virtual', 'Llamar a nietos', 'Taller de memoria'];

type Props = {
  items?: AgendaItem[];
};

export function WeekGrid({ items = [] }: Props) {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));

  return (
    <div className="grid gap-4 md:grid-cols-7">
      {days.map((day, index) => {
        const item = items.find((item) => new Date(item.startsAt).toDateString() === day.toDateString());
        return (
          <div key={day.toISOString()} className="panel-section p-4 text-center group hover:border-[#5f27cd] transition-colors relative flex flex-col items-center">
            <span className="text-sm font-bold uppercase text-[#9b93b0] group-hover:text-[#5f27cd] transition-colors">
              {format(day, 'EEE', { locale: es })}
            </span>
            <span className="text-3xl font-black text-[#1e1b26] mt-1 mb-3">
              {format(day, 'd')}
            </span>
            <div className={`text-xs font-semibold p-2 w-full rounded-lg ${item ? 'bg-[#5f27cd] text-white' : 'bg-[#f7f5f2] text-[#6b6080]'}`}>
              {item ? item.title : notes[index % notes.length]}
            </div>
          </div>
        );
      })}
    </div>
  );
}
