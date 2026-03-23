'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { register } from '@/lib/api';
import { Eye, EyeOff, UserPlus, CheckCircle2 } from 'lucide-react';

const INTERESTS = [
  'Arte y Pintura', 'Yoga', 'Caminatas', 'Musica', 'Jardineria',
  'Tecnologia', 'Cocina', 'Baile', 'Lectura', 'Viajes',
  'Fotografia', 'Teatro', 'Natacion', 'Historia', 'Idiomas',
];

const CITIES = [
  'Bogota', 'Medellin', 'Cali', 'Barranquilla', 'Cartagena',
  'Bucaramanga', 'Cucuta', 'Ibague', 'Pereira', 'Manizales', 'Otra',
];

export default function RegisterPage() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [step, setStep] = useState(1);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    city: '',
    ageRange: '55-64',
    interests: [] as string[],
    bio: '',
  });

  function set(field: string, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => { const n = { ...p }; delete n[field]; return n; });
  }

  function toggleInterest(i: string) {
    setForm((p) => ({
      ...p,
      interests: p.interests.includes(i) ? p.interests.filter((x) => x !== i) : [...p.interests, i],
    }));
  }

  function validateStep1() {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Tu nombre completo es requerido.';
    if (!form.email.trim()) e.email = 'El correo es requerido.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Ingresa un correo valido.';
    if (!form.password) e.password = 'La contrasena es requerida.';
    else if (form.password.length < 8) e.password = 'Minimo 8 caracteres.';
    if (!form.city) e.city = 'Selecciona tu ciudad.';
    return e;
  }

  function goStep2() {
    const e = validateStep1();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(2);
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (form.interests.length === 0) e.interests = 'Selecciona al menos un interes.';
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    try {
      const tokens = await register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        city: form.city,
        ageRange: form.ageRange,
        interests: form.interests,
        bio: form.bio.trim() || undefined,
      });
      setSession(tokens);
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No fue posible crear tu cuenta.';
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-[#0f0b1a] via-[#1a0d30] to-[#5f27cd] relative overflow-hidden flex-col justify-between p-14">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7c3aed] opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e07b00] opacity-10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <Link href="/" className="text-[1.4rem] font-black text-white">
            Club <span className="text-[#a78bfa]">55+</span>
          </Link>
        </div>
        <div className="relative z-10 flex flex-col gap-8">
          <h2 className="text-[2.2rem] font-black text-white leading-tight">
            Empieza tu nueva<br />
            <span className="text-[#a78bfa]">aventura hoy</span>
          </h2>
          <div className="flex flex-col gap-4 text-white/70">
            {['Registro gratuito y en 2 minutos', 'Acceso a cientos de actividades', 'Comunidad de mas de 5.000 personas', 'Agenda personal con recordatorios'].map((b) => (
              <div key={b} className="flex items-center gap-3 text-[1rem] font-semibold">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="relative z-10 text-white/40 text-sm">Club 55+ Colombia</p>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-20 bg-white">
        <div className="max-w-lg w-full mx-auto">
          <div className="lg:hidden mb-8">
            <Link href="/" className="text-[1.3rem] font-black text-[#1e1b26]">
              Club <span className="text-[#5f27cd]">55+</span>
            </Link>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black ${step === 1 ? 'bg-[#5f27cd] text-white' : 'bg-gray-200 text-[#9b93b0]'}`}>1</div>
            <div className={`flex-1 h-1.5 rounded-full ${step === 2 ? 'bg-[#5f27cd]' : 'bg-gray-200'}`} />
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black ${step === 2 ? 'bg-[#5f27cd] text-white' : 'bg-gray-200 text-[#9b93b0]'}`}>2</div>
          </div>

          <div className="mb-7">
            <h1 className="text-3xl font-black text-[#1e1b26] mb-1">
              {step === 1 ? 'Crear mi cuenta' : 'Tus intereses'}
            </h1>
            <p className="text-[#6b6080]">
              {step === 1 ? (
                <>Ya tienes cuenta? <Link href="/auth/login" className="text-[#5f27cd] font-bold hover:underline">Ingresar</Link></>
              ) : 'Elige lo que mas te gusta para personalizar tu experiencia'}
            </p>
          </div>

          {errors.general && (
            <div className="alert alert-danger mb-5" role="alert">{errors.general}</div>
          )}

          {step === 1 ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fullName">Nombre completo</label>
                <input id="fullName" type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)}
                  placeholder="Ej: Maria Teresa Rodriguez" className={`input-modern ${errors.fullName ? 'error' : ''}`} autoComplete="name" />
                {errors.fullName && <p className="field-error">{errors.fullName}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email">Correo electronico</label>
                <input id="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                  placeholder="ejemplo@correo.com" className={`input-modern ${errors.email ? 'error' : ''}`} autoComplete="email" />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="password">Contrasena</label>
                <div className="relative">
                  <input id="password" type={showPwd ? 'text' : 'password'} value={form.password}
                    onChange={(e) => set('password', e.target.value)}
                    placeholder="Minimo 8 caracteres"
                    className={`input-modern pr-12 ${errors.password ? 'error' : ''}`}
                    autoComplete="new-password" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9b93b0] hover:text-[#5f27cd] transition-colors">
                    {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="field-error">{errors.password}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="city">Ciudad</label>
                  <select id="city" value={form.city} onChange={(e) => set('city', e.target.value)}
                    className={`input-modern ${errors.city ? 'error' : ''}`}>
                    <option value="">Selecciona...</option>
                    {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.city && <p className="field-error">{errors.city}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ageRange">Rango de edad</label>
                  <select id="ageRange" value={form.ageRange} onChange={(e) => set('ageRange', e.target.value)}
                    className="input-modern">
                    <option value="55-59">55-59 anios</option>
                    <option value="60-64">60-64 anios</option>
                    <option value="65-69">65-69 anios</option>
                    <option value="70-74">70-74 anios</option>
                    <option value="75+">75+ anios</option>
                  </select>
                </div>
              </div>

              <button type="button" onClick={goStep2} className="btn btn-primary w-full text-[1.05rem] mt-1">
                Continuar <span className="ml-1">-&gt;</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <p className="font-bold text-[#1e1b26] mb-3">Que te gusta hacer? (elige varios)</p>
                <div className="flex flex-wrap gap-2.5">
                  {INTERESTS.map((i) => {
                    const active = form.interests.includes(i);
                    return (
                      <button
                        key={i} type="button" onClick={() => toggleInterest(i)}
                        className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all ${active ? 'bg-[#5f27cd] text-white border-[#5f27cd]' : 'bg-white text-[#6b6080] border-[#e4dff5] hover:border-[#5f27cd]'}`}
                      >{i}</button>
                    );
                  })}
                </div>
                {errors.interests && <p className="field-error mt-2">{errors.interests}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="bio">Cuentanos un poco sobre ti (opcional)</label>
                <textarea id="bio" value={form.bio} onChange={(e) => set('bio', e.target.value)}
                  placeholder="Ej: Me encanta la naturaleza, la lectura y compartir con familia..." rows={3} className="input-modern" />
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn btn-ghost flex-1">
                  Atras
                </button>
                <button type="submit" disabled={loading} className="btn btn-primary flex-[2] text-[1.05rem]">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creando cuenta...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <UserPlus className="w-5 h-5" /> Crear mi cuenta
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link href="/" className="text-[#9b93b0] text-sm hover:text-[#5f27cd] transition-colors">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
