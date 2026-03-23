import type { Activity, CommunityPost } from '@/types/api';

export const personas = {
  visitor: {
    label: 'Visitante',
    goal: 'Explorar actividades y comunidad antes de registrarse.',
  },
  user: {
    label: 'Usuario 55+',
    goal: 'Gestionar perfil, agenda, comunidad y notificaciones.',
  },
  provider: {
    label: 'Proveedor',
    goal: 'Crear actividades y monitorear inscripciones.',
  },
  admin: {
    label: 'Administrador',
    goal: 'Revisar usuarios, actividades y moderacion.',
  },
};

export const providerMetrics = [
  { title: 'Actividades activas', value: '9' },
  { title: 'Inscritos del mes', value: '186' },
  { title: 'Satisfaccion promedio', value: '4.8/5' },
];

export const adminMetrics = [
  { label: 'Usuarios registrados', value: '1.286' },
  { label: 'Actividades activas', value: '82' },
  { label: 'Publicaciones en comunidad', value: '614' },
  { label: 'Inscripciones del mes', value: '2.143' },
];

export const dashboardMetrics = [
  { label: 'Actividades inscritas', value: '12', helper: '3 esta semana' },
  { label: 'Contactos en comunidad', value: '27', helper: '5 nuevas conexiones' },
  { label: 'Recordatorios activos', value: '8', helper: '2 hoy' },
  { label: 'Logros de bienestar', value: '6', helper: 'Meta mensual 75%' },
];

export const profileSummary = {
  fullName: 'Marta Lucia Rojas',
  city: 'Bogota',
  ageRange: '60-65',
  bio: 'Me encantan los talleres culturales, caminatas al aire libre y compartir recetas tradicionales.',
  interests: ['Cultura', 'Actividad fisica suave', 'Musica', 'Voluntariado'],
};

export const providerProfile = {
  name: 'Fundacion Vida Activa',
  city: 'Bogota',
  contact: 'contacto@vidaactiva.org',
  specialty: 'Envejecimiento activo y talleres cognitivos',
};

export const adminProfile = {
  name: 'Laura Andrea Torres',
  role: 'ADMIN',
  region: 'Nacional',
};

export const mockActivities: Activity[] = [
  {
    id: 'mock-1',
    title: 'Taller de memoria activa con musica',
    description: 'Ejercicios practicos para estimular memoria y atencion usando canciones colombianas.',
    city: 'Bogota',
    startAt: new Date().toISOString(),
    endAt: new Date(Date.now() + 90 * 60 * 1000).toISOString(),
    mode: 'PRESENTIAL',
    visibility: 'PUBLIC',
    capacity: 30,
    approved: true,
    category: { id: 'cat-1', name: 'Bienestar' },
    organizer: { id: 'org-1', fullName: 'Fundacion Vida Activa', city: 'Bogota' },
    _count: { registrations: 18 },
  },
  {
    id: 'mock-2',
    title: 'Club de lectura intergeneracional',
    description: 'Encuentro virtual para conversar sobre historias de vida y literatura latinoamericana.',
    city: 'Medellin',
    startAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    endAt: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
    mode: 'VIRTUAL',
    visibility: 'PUBLIC',
    capacity: 45,
    approved: true,
    category: { id: 'cat-2', name: 'Comunidad' },
    organizer: { id: 'org-2', fullName: 'Red Senior Medellin', city: 'Medellin' },
    _count: { registrations: 32 },
  },
  {
    id: 'mock-3',
    title: 'Yoga suave para movilidad articular',
    description: 'Sesion guiada con ejercicios de bajo impacto para mejorar equilibrio y flexibilidad.',
    city: 'Cali',
    startAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    endAt: new Date(Date.now() + (2 * 24 + 1) * 60 * 60 * 1000).toISOString(),
    mode: 'HYBRID',
    visibility: 'PUBLIC',
    capacity: 25,
    approved: true,
    category: { id: 'cat-3', name: 'Actividad fisica' },
    organizer: { id: 'org-3', fullName: 'Centro Integral Senior Cali', city: 'Cali' },
    _count: { registrations: 21 },
  },
  {
    id: 'mock-4',
    title: 'Taller de finanzas cotidianas para pensionados',
    description: 'Recomendaciones practicas para presupuesto, ahorro y prevencion de fraudes digitales.',
    city: 'Barranquilla',
    startAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    endAt: new Date(Date.now() + (3 * 24 + 2) * 60 * 60 * 1000).toISOString(),
    mode: 'VIRTUAL',
    visibility: 'PUBLIC',
    capacity: 60,
    approved: true,
    category: { id: 'cat-4', name: 'Educacion' },
    organizer: { id: 'org-4', fullName: 'Aula Senior Caribe', city: 'Barranquilla' },
    _count: { registrations: 48 },
  },
];

export const mockPosts: CommunityPost[] = [
  {
    id: 'post-1',
    content: 'Hoy asisti a una clase de baile tradicional y me senti con mucha energia. Recomiendo el plan.',
    createdAt: new Date().toISOString(),
    author: { id: 'usr-1', fullName: 'Marta Lucia Rojas', city: 'Bogota' },
    comments: [
      { id: 'c1', content: 'Que bueno, me anoto para la proxima.', author: { fullName: 'Rosa Elena' } },
      { id: 'c2', content: 'Gracias por compartir.', author: { fullName: 'Carlos M.' } },
    ],
    reactions: [{ id: 'r1', type: 'LIKE' }, { id: 'r2', type: 'APLAUSO' }],
  },
  {
    id: 'post-2',
    content: 'Busco recomendaciones de caminatas seguras en Cali para adultos mayores.',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    author: { id: 'usr-2', fullName: 'Jose Antonio Pena', city: 'Cali' },
    comments: [{ id: 'c3', content: 'Te recomiendo el recorrido del rio.', author: { fullName: 'Lina P.' } }],
    reactions: [{ id: 'r3', type: 'LIKE' }],
  },
  {
    id: 'post-3',
    content: 'Comparto una receta saludable de sopa de verduras que preparamos en el taller de nutricion.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    author: { id: 'usr-3', fullName: 'Amparo Guzman', city: 'Barranquilla' },
    comments: [
      { id: 'c4', content: 'La prepare y quedo deliciosa.', author: { fullName: 'Ruben T.' } },
      { id: 'c5', content: 'Gracias por compartir ingredientes.', author: { fullName: 'Sonia C.' } },
    ],
    reactions: [{ id: 'r4', type: 'LIKE' }, { id: 'r5', type: 'LOVE' }, { id: 'r6', type: 'APLAUSO' }],
  },
];

export const notifications = [
  { id: 'n1', title: 'Actividad confirmada', description: 'Tu cupo para Taller de memoria activa fue confirmado.', time: 'Hace 15 minutos' },
  { id: 'n2', title: 'Nuevo comentario', description: 'Rosa Elena comento en tu publicacion reciente.', time: 'Hace 1 hora' },
  { id: 'n3', title: 'Recordatorio de agenda', description: 'Manana tienes Club de lectura intergeneracional a las 10:00 a.m.', time: 'Ayer' },
  { id: 'n4', title: 'Actividad sugerida', description: 'Encontramos una nueva clase de yoga suave en tu ciudad.', time: 'Hace 2 dias' },
  { id: 'n5', title: 'Mensaje del proveedor', description: 'Se compartio material de apoyo del taller de memoria.', time: 'Hace 3 dias' },
];

export const agendaItems = [
  { id: 'ag1', day: 'Lunes', title: 'Taller de memoria activa', time: '10:00 a.m.', place: 'Casa Comunitaria Chapinero' },
  { id: 'ag2', day: 'Martes', title: 'Yoga suave', time: '8:00 a.m.', place: 'Parque Metropolitano' },
  { id: 'ag3', day: 'Miercoles', title: 'Club de lectura virtual', time: '4:00 p.m.', place: 'Sala virtual Club 55+' },
  { id: 'ag4', day: 'Jueves', title: 'Charla de finanzas cotidianas', time: '11:00 a.m.', place: 'Aula virtual' },
  { id: 'ag5', day: 'Viernes', title: 'Encuentro de cocina saludable', time: '2:30 p.m.', place: 'Centro Cultural Suba' },
];

export const adminUsers = [
  { id: 'u1', name: 'Marta Lucia Rojas', role: 'USER', city: 'Bogota', status: 'Activo' },
  { id: 'u2', name: 'Jose Antonio Pena', role: 'USER', city: 'Cali', status: 'Activo' },
  { id: 'u3', name: 'Fundacion Vida Activa', role: 'PROVIDER', city: 'Bogota', status: 'Activo' },
  { id: 'u4', name: 'Centro Integral Senior Cali', role: 'PROVIDER', city: 'Cali', status: 'Activo' },
  { id: 'u5', name: 'Laura Andrea Torres', role: 'ADMIN', city: 'Medellin', status: 'Activo' },
];

export const adminActivities = [
  { id: 'a1', title: 'Taller de memoria activa', city: 'Bogota', status: 'Aprobada' },
  { id: 'a2', title: 'Clase de yoga suave', city: 'Cali', status: 'Pendiente' },
  { id: 'a3', title: 'Encuentro coral', city: 'Medellin', status: 'En revision' },
  { id: 'a4', title: 'Finanzas cotidianas para pensionados', city: 'Barranquilla', status: 'Aprobada' },
];

export const adminPosts = [
  { id: 'p1', excerpt: 'Hoy asisti a una clase de baile tradicional...', reports: 0, status: 'Visible' },
  { id: 'p2', excerpt: 'Mensaje con lenguaje no apropiado...', reports: 3, status: 'Moderar' },
  { id: 'p3', excerpt: 'Duda sobre enlaces externos en comentario...', reports: 1, status: 'Revisar' },
];
