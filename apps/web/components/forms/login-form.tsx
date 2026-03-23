"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/lib/schemas';
import { login } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { roleFromAccessToken } from '@/lib/session';
import { LogIn } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginInput) => {
    try {
      const result = await login(values);
      setSession({ ...result, role: roleFromAccessToken(result.accessToken) }); 
      router.push('/dashboard');
    } catch {
      setError('root', { message: 'No fue posible iniciar sesión. Verifica tus datos o intenta de nuevo.' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex flex-col w-full">
      
      <div className="flex flex-col gap-2">
        <label className="text-[1.15rem] font-bold text-gray-800 ml-1" htmlFor="email">
          Correo Electrónico
        </label>
        <input 
          id="email"
          type="email"
          {...register('email')} 
          placeholder="ejemplo@correo.com"
          className="input-modern" 
        />
        {errors.email && (
          <span className="text-[1rem] font-bold text-red-700 bg-red-50 p-3 rounded-xl mt-1 border border-red-100">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[1.15rem] font-bold text-gray-800 ml-1" htmlFor="password">
          Contraseña
        </label>
        <input 
          id="password"
          type="password" 
          {...register('password')} 
          placeholder="Escribe tu contraseña segura"
          className="input-modern" 
        />
        {errors.password && (
          <span className="text-[1rem] font-bold text-red-700 bg-red-50 p-3 rounded-xl mt-1 border border-red-100">
            {errors.password.message}
          </span>
        )}
      </div>

      {errors.root && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-center mt-2">
          <p className="text-[1.1rem] font-bold text-red-700">
            {errors.root.message}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full text-xl mt-6 py-5 shadow-xl hover:shadow-2xl"
      >
        <LogIn className="w-6 h-6" />
        {isSubmitting ? 'Verificando datos...' : 'Ingresar a mi cuenta'}
      </button>
    </form>
  );
}
