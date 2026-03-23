'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { login } from '@/lib/api';
import { Eye, EyeOff, LogIn, Shield, Users, Calendar } from 'lucide-react';

const highlights = [
  { icon: 'users',    text: '+5.000 miembros activos' },
  { icon: 'calendar', text: '+200 actividades al mes' },
  { icon: 'shield',   text: 'Plataforma 100% segura' },
];

export default function LoginPage() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: typeof errors = {};
    if (!email.trim()) e.email = 'El correo es requerido.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Ingresa un correo valido.';
    if (!password) e.password = 'La contrasena es requerida.';
    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const val = validate();
    if (Object.keys(val).length) { setErrors(val); return; }
    setErrors({});
    setLoading(true);
    try {
      const tokens = await login({ email: email.trim(), password });
      setSession(tokens);
      router.push('/dashboard');
    } catch {
      setErrors({ general: 'Correo o contrasena incorrectos. Verifica tus datos.' });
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
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
              <span className="text-white font-black text-lg">55+</span>
            </div>
            <span className="text-[1.4rem] font-black text-white">Club 55+</span>
          </Link>
        </div>
        <div className="relative z-10 flex flex-col gap-8">
          <h2 className="text-[2.2rem] font-black text-white leading-tight">
            Bienvenido de vuelta a tu comunidad
          </h2>
          <p className="text-white/65 text-[1.05rem] leading-relaxed">
            Miles de personas mayores de 55 anios ya estan disfrutando actividades, haciendo amigos y viviendo esta etapa al maximo.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-white/10 border border-white/15 px-5 py-3.5 rounded-2xl">
              <Users className="w-5 h-5 text-[#a78bfa]" />
              <span className="text-white/85 font-semibold">+5.000 miembros activos</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 border border-white/15 px-5 py-3.5 rounded-2xl">
              <Calendar className="w-5 h-5 text-[#a78bfa]" />
              <span className="text-white/85 font-semibold">+200 actividades al mes</span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 border border-white/15 px-5 py-3.5 rounded-2xl">
              <Shield className="w-5 h-5 text-[#a78bfa]" />
              <span className="text-white/85 font-semibold">Plataforma 100% segura</span>
            </div>
          </div>
        </div>
        <p className="relative z-10 text-white/40 text-sm">Club 55+ Colombia</p>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-24 bg-white">
        <div className="max-w-md w-full mx-auto">
          <div className="lg:hidden mb-8">
            <Link href="/" className="text-[1.3rem] font-black text-[#1e1b26]">
              Club <span className="text-[#5f27cd]">55+</span>
            </Link>
          </div>
          <div className="mb-9">
            <h1 className="text-3xl font-black text-[#1e1b26] mb-2">Ingresar</h1>
            <p className="text-[#6b6080]">
              No tienes cuenta?{' '}
              <Link href="/auth/register" className="text-[#5f27cd] font-bold hover:underline">
                Registrate gratis
              </Link>
            </p>
          </div>

          {errors.general && (
            <div className="alert alert-danger mb-6" role="alert">
              <Shield className="w-5 h-5 flex-shrink-0" />
              <span>{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email">Correo electronico</label>
              <input
                id="email" type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className={`input-modern ${errors.email ? 'error' : ''}`}
                autoComplete="email"
              />
              {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password">Contrasena</label>
              <div className="relative">
                <input
                  id="password" type={showPwd ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tu contrasena"
                  className={`input-modern pr-12 ${errors.password ? 'error' : ''}`}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9b93b0] hover:text-[#5f27cd] transition-colors"
                  aria-label={showPwd ? 'Ocultar' : 'Mostrar'}>
                  {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="field-error" role="alert">{errors.password}</p>}
            </div>

            <div className="flex justify-end -mt-1">
              <Link href="#" className="text-[#5f27cd] font-semibold text-sm hover:underline">
                Olvide mi contrasena
              </Link>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full text-[1.05rem]">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Ingresando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn className="w-5 h-5" /> Ingresar a mi cuenta
                </span>
              )}
            </button>
          </form>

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
