'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getMyProfile, updateMyProfile } from '@/lib/api';
import { Save, ArrowLeft } from 'lucide-react';

const CITIES = ['Bogota','Medellin','Cali','Barranquilla','Cartagena','Bucaramanga','Ibague','Pereira','Manizales','Otra'];
const INTERESTS = ['Arte y Pintura','Yoga','Caminatas','Musica','Jardineria','Tecnologia','Cocina','Baile','Lectura','Viajes','Fotografia','Teatro','Natacion','Historia','Idiomas'];

export default function EditProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ fullName: '', city: '', ageRange: '', bio: '', interests: [] as string[] });

  useEffect(() => {
    setLoading(true);
    getMyProfile().then((p) => {
      setForm({ fullName: p.fullName ?? '', city: p.city ?? '', ageRange: p.ageRange ?? '', bio: p.bio ?? '', interests: (p.interests as string[]) ?? [] });
    }).catch(() => setError('No se pudo cargar el perfil.')).finally(() => setLoading(false));
  }, []);

  function set(field: string, value: string) { setForm((p) => ({ ...p, [field]: value })); }

  function toggleInterest(i: string) {
    setForm((p) => ({ ...p, interests: p.interests.includes(i) ? p.interests.filter((x) => x !== i) : [...p.interests, i] }));
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!form.fullName.trim()) { setError('El nombre es requerido.'); return; }
    setSaving(true); setError('');
    try {
      await updateMyProfile({ fullName: form.fullName, city: form.city || undefined, ageRange: form.ageRange || undefined, bio: form.bio || undefined, interests: form.interests });
      setSuccess(true);
      setTimeout(() => router.push('/profile'), 1200);
    } catch { setError('No se pudo guardar los cambios.'); } finally { setSaving(false); }
  }

  if (loading) return <div className="page-shell-narrow"><div className="skeleton h-64 rounded-2xl" /></div>;

  return (
    <div className="page-shell-narrow">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/profile" className="btn btn-ghost btn-icon">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Editar Perfil</h1>
          <p className="text-[#6b6080]">Actualiza tu informacion personal.</p>
        </div>
      </div>

      {success && <div className="alert alert-success mb-5">Perfil actualizado correctamente.</div>}
      {error && <div className="alert alert-danger mb-5" role="alert">{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="panel-section flex flex-col gap-5">
          <h2 className="font-bold text-[#1e1b26] text-lg">Datos personales</h2>
          <div className="flex flex-col gap-1.5">
            <input id="fullName" type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder="Tu nombre completo" className="input-modern" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city">Ciudad</label>
              <select id="city" value={form.city} onChange={(e) => set('city', e.target.value)} className="input-modern">
                <option value="">Selecciona...</option>
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="age">Rango de edad</label>
              <select id="age" value={form.ageRange} onChange={(e) => set('ageRange', e.target.value)} className="input-modern">
                <option value="">Selecciona...</option>
                {['55-59','60-64','65-69','70-74','75+'].map((a) => <option key={a} value={a}>{a} anios</option>)}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <textarea id="bio" value={form.bio} onChange={(e) => set('bio', e.target.value)} placeholder="Cuentanos algo sobre ti..." rows={4} className="input-modern" />
          </div>
        </div>

        <div className="panel-section flex flex-col gap-4">
          <h2 className="font-bold text-[#1e1b26] text-lg">Mis intereses</h2>
          <div className="flex flex-wrap gap-2.5">
            {INTERESTS.map((i) => {
              const active = form.interests.includes(i);
              return (
                <button key={i} type="button" onClick={() => toggleInterest(i)}
                  className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all ${active ? 'bg-[#5f27cd] text-white border-[#5f27cd]' : 'bg-white text-[#6b6080] border-[#e4dff5] hover:border-[#5f27cd]'}`}
                >{i}</button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-3">
          <Link href="/profile" className="btn btn-ghost flex-1">Cancelar</Link>
          <button type="submit" disabled={saving} className="btn btn-primary flex-[2]">
            {saving ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Guardando...</span> : <><Save className="w-5 h-5" /> Guardar cambios</>}
          </button>
        </div>
      </form>
    </div>
  );
}
