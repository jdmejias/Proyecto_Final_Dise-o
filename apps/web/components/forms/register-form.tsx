"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterInput } from '@/lib/schemas';
import { register as registerRequest } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { roleFromAccessToken } from '@/lib/session';
import { Heart } from 'lucide-react';

export function RegisterForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterInput) => {
    try {
      const result = await registerRequest(values);
      setSession({ ...result, role: roleFromAccessToken(result.accessToken) }); 
      router.push('/profile/edit');
    } catch {
      setError('root', { message: 'No fue posible crear la cuenta en este momento. Intenta nuevamente.' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex flex-col w-full">
      
      <div className="flex flex-col gap-2">
        <label className="text-[1.15rem] font-bold text-gray-800 ml-1" htmlFor="fullName">
          Nombre Completo
        </label>
        <input 
          id="fullName"
          type="text"
          {...register('fullName')} 
          placeholder="Escribe tu nombre y apellido"
          className="input-modern" 
        />
        {errors.fullName && (
          <span className="text-[1rem] font-bold text-red-700 bg-red-50 p-3 rounded-xl mt-1 border border-red-100">
            {errors.fullName.message}
          </span>
        )}
      </div>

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
          placeholder="Crea una contraseña segura"
          className="input-modern" 
        />
        {errors.password && (
          <span className="text-[1rem] font-bold text-red-700 bg-red-50 p-3 rounded-xl mt-1 border border-red-100">
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[1.15rem] font-bold text-gray-800 ml-1" htmlFor="city">
          Ciudad donde vives
        </label>
        <input 
          id="city"
          type="text"
          {...register('city')} 
          placeholder="Ej: Bogotá, Medellín..."
          className="input-modern" 
        />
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
        <Heart className="w-6 h-6 mr-2" />
        {isSubmitting ? 'Preparando todo...' : 'Crear mi Cuenta Ahora'}
      </button>
    </form>
  );
}
