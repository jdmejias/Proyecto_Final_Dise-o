import Link from 'next/link';
import { ArrowLeft, Save, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function CreateActivityPage() {
  return (
    <div className="page-shell-narrow">
      <div className="mb-6">
        <Link href="/providers/dashboard" className="btn btn-ghost !px-4 !min-h-[40px] text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Volver al panel
        </Link>
      </div>

      <div className="mb-8">
        <div className="badge badge-brand mb-3">Nueva publicacion</div>
        <h1 className="text-3xl font-black text-[#1e1b26] mb-2">Sugerir Actividad</h1>
        <p className="text-[#6b6080]">Diligencia la informacion principal para publicar una experiencia segura y clara para usuarios 55+.</p>
      </div>

      <div className="alert alert-warning mb-8">
        <ShieldAlert className="w-5 h-5 flex-shrink-0" />
        <div>
          <p className="font-bold text-[#1e1b26]">Integracion pendiente</p>
          <p className="text-[#6b6080] text-sm mt-0.5">Conecta este formulario al endpoint POST /activities para habilitar la publicacion directa desde esta vista.</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <form className="panel-section flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label>Titulo de la actividad *</label>
            <input type="text" className="input-modern" placeholder="Ej: Taller de Pintura Acuarela" required />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label>Modalidad *</label>
              <select className="input-modern" required>
                <option value="">Selecciona...</option>
                <option value="PRESENTIAL">Presencial</option>
                <option value="VIRTUAL">Virtual</option>
                <option value="HYBRID">Hibrido</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label>Ciudad</label>
              <input type="text" className="input-modern" placeholder="Ej: Bogota" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label>Fecha y hora de inicio *</label>
              <input type="datetime-local" className="input-modern" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label>Cupos maximo</label>
              <input type="number" className="input-modern" placeholder="Ej: 20" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label>Descripcion detallada *</label>
            <textarea className="input-modern" rows={5} placeholder="Objetivos, requisitos y recomendaciones de seguridad..." required />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#f0ecfa]">
            <Link href="/providers/dashboard" className="btn btn-ghost flex-1">Cancelar</Link>
            <button type="button" className="btn btn-primary flex-[2]">
              <Save className="w-4 h-4" /> Guardar actividad
            </button>
          </div>
        </form>

        <div className="panel-section bg-[#f7f5f2] border-none self-start">
          <h3 className="text-lg font-black text-[#1e1b26] mb-4">Checklist de publicacion</h3>
          <ul className="flex flex-col gap-3">
            {[
              'Lenguaje simple y respetuoso.',
              'Confirma direccion o enlace.',
               'Cupos para control de asistencia.',
               'Aclara si requiere acompaniante.'
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[#6b6080] text-[0.95rem]">
                <CheckCircle2 className="w-5 h-5 text-[#0a8f5c] flex-shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
