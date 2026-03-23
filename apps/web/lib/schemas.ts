import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email('Ingresa un correo valido.'),
  password: z.string().min(8, 'Minimo 8 caracteres.'),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Ingresa tu nombre completo.'),
  email: z.email('Ingresa un correo valido.'),
  password: z.string().min(8, 'Minimo 8 caracteres.'),
  city: z.string().optional(),
  ageRange: z.string().optional(),
  bio: z.string().max(280).optional(),
});

export const activityFilterSchema = z.object({
  city: z.string().optional(),
  mode: z.enum(['PRESENTIAL', 'VIRTUAL', 'HYBRID']).optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ActivityFilterInput = z.infer<typeof activityFilterSchema>;
