# Club 55+ / Comunidad 55+

Plataforma fullstack para personas mayores de 55 anos en Colombia, enfocada en bienestar, integracion social, participacion y descubrimiento de actividades.

## Stack

- Frontend: Next.js 16 (App Router) + TypeScript + Tailwind CSS
- Backend: NestJS + TypeScript
- Base de datos: PostgreSQL
- ORM: Prisma
- Auth: JWT access + refresh token
- Validaciones: Zod (frontend) + class-validator (backend)
- Estado frontend: React Query + Zustand
- Formularios: React Hook Form
- Fechas: date-fns
- API docs: Swagger
- Entorno local DB: Docker Compose

## Monorepo

- apps/web: frontend Next.js
- apps/api: backend NestJS

## Variables de entorno

### API

Crea apps/api/.env a partir de apps/api/.env.example:

- NODE_ENV
- PORT
- WEB_ORIGIN
- DATABASE_URL
- JWT_ACCESS_SECRET
- JWT_REFRESH_SECRET
- JWT_ACCESS_TTL_SECONDS
- JWT_REFRESH_TTL_SECONDS

### Web

Crea apps/web/.env.local a partir de apps/web/.env.example:

- NEXT_PUBLIC_API_URL

## Levantar proyecto (local)

1. Instalar dependencias

```bash
npm install
```

2. Levantar Postgres

```bash
docker compose up -d
```

3. Preparar base de datos

```bash
npm run prisma:generate
cd apps/api
npx prisma migrate dev --name init
npm run prisma:seed
cd ../..
```

4. Ejecutar backend y frontend en terminales separadas

```bash
npm run dev:api
npm run dev:web
```

5. Swagger

- http://localhost:4000/docs

## Build

```bash
npm run build
```

## Seed inicial

Se generan usuarios, categorias, actividades, publicaciones, recomendaciones, agenda y notificaciones.

Credenciales de ejemplo (password comun):

- admin@club55plus.co
- aliado@club55plus.co
- maria.arias@correo.co
- jorge.mejia@correo.co

Password seed:

- Club55plus*2026

## Modulos implementados

- Autenticacion: registro, login, refresh, logout, forgot/reset password
- Perfil de usuario: consulta/edicion, historial y agenda
- Actividades: listado, detalle, filtros, creacion/edicion, registro sin pagos
- Comunidad: publicaciones, comentarios, reacciones, recomendaciones
- Calendario/agenda: vista por rango y creacion manual
- Proveedores: perfil y panel de actividades
- Administrador: gestion de usuarios, moderacion, aprobacion y metricas
- Notificaciones: listado y marcado como leidas

## Endpoints principales

### Auth

- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout
- POST /auth/forgot-password
- POST /auth/reset-password

### Users

- GET /users/me
- PATCH /users/me
- GET /users/me/history
- GET /users/me/agenda

### Activities

- GET /activities
- GET /activities/:id
- POST /activities
- PATCH /activities/:id
- POST /activities/:id/register
- GET /activities/me/registered/list

### Community

- GET /community/posts
- POST /community/posts
- POST /community/posts/:postId/comments
- POST /community/posts/:postId/reactions
- POST /community/recommendations

### Calendar

- GET /calendar/range
- POST /calendar/items

### Providers

- GET /providers/me
- POST /providers/me
- GET /providers/dashboard

### Admin

- GET /admin/users
- PATCH /admin/users/:id/toggle
- PATCH /admin/posts/:id/moderate
- PATCH /admin/activities/:id/approve
- GET /admin/metrics

### Notifications

- GET /notifications
- PATCH /notifications/:id/read

## Notas MVP

- No hay pagos ni ecommerce (cumple restriccion).
- Arquitectura monolitica modular (sin microservicios).
- API con respuesta consistente, validacion global, filtro de errores, guards de auth/roles.
- Interfaz de alto contraste, tipografia legible, navegacion simple y botones grandes para publico 55+.
