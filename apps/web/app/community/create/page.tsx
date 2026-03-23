import Link from 'next/link';
import { ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

export default function CreatePostPage() {
  return (
    <div className="page-shell-narrow">
      <div className="mb-6">
        <Link href="/community" className="btn btn-ghost !px-4 !min-h-[40px] text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Volver a la comunidad
        </Link>
      </div>

      <div className="mb-8">
        <div className="badge badge-brand mb-3">Comunidad</div>
        <h1 className="text-3xl font-black text-[#1e1b26] mb-2">Crear publicacion</h1>
        <p className="text-[#6b6080]">Comparte aprendizajes, historias o recomendaciones utiles para otras personas 55+.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <form className="panel-section flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[#1e1b26]">Que quieres compartir hoy?</label>
            <textarea
              className="input-modern"
              rows={6}
              placeholder="Ejemplo: hoy participe en una caminata de baja exigencia y quiero compartir como prepararme mejor..."
              required
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#f0ecfa]">
            <Link href="/community" className="btn btn-ghost flex-1">Cancelar</Link>
            <button type="submit" className="btn btn-primary flex-[2]">
              <Send className="w-4 h-4" /> Publicar en el muro
            </button>
          </div>
        </form>

        <div className="panel-section bg-[#f7f5f2] border-none self-start">
          <h3 className="text-lg font-black text-[#1e1b26] mb-4">Buenas practicas</h3>
          <ul className="flex flex-col gap-3">
            {[
              'Usa un lenguaje amable y positivo.',
              'No compartas datos personales sensibles.',
              'Prioriza recomendaciones constructivas.'
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[#6b6080] text-[0.95rem] leading-snug">
                <CheckCircle2 className="w-5 h-5 text-[#5f27cd] flex-shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
