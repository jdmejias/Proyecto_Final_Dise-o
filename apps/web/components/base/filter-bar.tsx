import Link from 'next/link';

type Props = {
  tags: string[];
};

export function FilterBar({ tags }: Props) {
  return (
    <div className="card-modern bg-[#faf9f6] p-6 w-full mb-2">
      <div className="grid gap-4 md:grid-cols-[2.5fr_1fr]">
        <div className="relative">
          <input 
            type="text" 
            placeholder="¿Qué te gustaría aprender hoy? (Ej: Yoga, Manualidades...)" 
            className="input-modern"
          />
        </div>
        <select className="input-modern appearance-none bg-white cursor-pointer font-medium text-gray-700">
          <option value="">Cualquier lugar</option>
          <option value="bogota">Bogotá</option>
          <option value="medellin">Medellín</option>
          <option value="cali">Cali</option>
        </select>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/activities?tag=${encodeURIComponent(tag)}`}
            className="badge badge-neutral hover:badge-brand hover:scale-105 transition-transform !px-4 !py-2 !text-sm cursor-pointer"
          >
            {tag}
          </Link>
        ))}
      </div>
    </div>
  );
}
