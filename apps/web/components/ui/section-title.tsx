import { Sparkles } from 'lucide-react';

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 text-center flex flex-col items-center">
      <div className="mb-4 inline-flex items-center gap-2 bg-[#f3eafa] text-[#5a269c] px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider border border-purple-100">
        <Sparkles className="h-4 w-4" />
        Plataforma Encuentro 55+
      </div>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#2b2738] max-w-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-3xl text-xl leading-relaxed text-gray-600">{subtitle}</p>
      )}
    </div>
  );
}
