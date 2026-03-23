import { PrismaClient, Role, ActivityMode, ActivityVisibility, ReactionType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Club55plus*2026', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@club55plus.co' },
    update: {},
    create: {
      email: 'admin@club55plus.co',
      fullName: 'Administradora Club 55+',
      role: Role.ADMIN,
      city: 'Bogota',
      ageRange: '55-64',
      interests: ['gestion', 'comunidad'],
      bio: 'Equipo administrador del Club 55+.',
      passwordHash,
    },
  });

  const providerUser = await prisma.user.upsert({
    where: { email: 'aliado@club55plus.co' },
    update: {},
    create: {
      email: 'aliado@club55plus.co',
      fullName: 'Fundacion Vida Activa',
      role: Role.PROVIDER,
      city: 'Medellin',
      ageRange: '45-54',
      interests: ['bienestar', 'movimiento'],
      bio: 'Aliado enfocado en actividades de bienestar.',
      passwordHash,
    },
  });

  await prisma.providerProfile.upsert({
    where: { userId: providerUser.id },
    update: {},
    create: {
      userId: providerUser.id,
      organizationName: 'Fundacion Vida Activa',
      description: 'Programas de salud preventiva y actividad fisica para personas 55+.',
      phone: '+57 3100000000',
      website: 'https://vidaactiva.co',
      verified: true,
    },
  });

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'maria.arias@correo.co' },
      update: {},
      create: {
        email: 'maria.arias@correo.co',
        fullName: 'Maria Arias',
        role: Role.USER55,
        city: 'Bogota',
        ageRange: '65-74',
        interests: ['lectura', 'yoga', 'caminatas'],
        bio: 'Me encanta compartir experiencias y conocer personas nuevas.',
        passwordHash,
      },
    }),
    prisma.user.upsert({
      where: { email: 'jorge.mejia@correo.co' },
      update: {},
      create: {
        email: 'jorge.mejia@correo.co',
        fullName: 'Jorge Mejia',
        role: Role.USER55,
        city: 'Cali',
        ageRange: '55-64',
        interests: ['musica', 'tecnologia', 'voluntariado'],
        bio: 'Aprendiendo cada dia y apoyando a mi comunidad.',
        passwordHash,
      },
    }),
  ]);

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Bienestar' },
      update: {},
      create: { name: 'Bienestar', description: 'Actividades de salud y bienestar integral.' },
    }),
    prisma.category.upsert({
      where: { name: 'Cultura' },
      update: {},
      create: { name: 'Cultura', description: 'Experiencias artisticas y culturales.' },
    }),
    prisma.category.upsert({
      where: { name: 'Integracion Social' },
      update: {},
      create: { name: 'Integracion Social', description: 'Encuentros para fortalecer redes sociales.' },
    }),
  ]);

  const activity1 = await prisma.activity.create({
    data: {
      title: 'Caminata guiada en Parque Simon Bolivar',
      description: 'Caminata suave con pausas activas y espacio para conversar.',
      city: 'Bogota',
      startAt: new Date('2026-04-05T14:00:00.000Z'),
      endAt: new Date('2026-04-05T16:00:00.000Z'),
      mode: ActivityMode.PRESENTIAL,
      visibility: ActivityVisibility.PUBLIC,
      capacity: 40,
      approved: true,
      categoryId: categories[0].id,
      organizerId: providerUser.id,
    },
  });

  const activity2 = await prisma.activity.create({
    data: {
      title: 'Club de lectura: historias de vida',
      description: 'Espacio semanal de lectura y conversacion intergeneracional.',
      city: 'Cali',
      startAt: new Date('2026-04-07T22:00:00.000Z'),
      endAt: new Date('2026-04-08T00:00:00.000Z'),
      mode: ActivityMode.VIRTUAL,
      visibility: ActivityVisibility.PUBLIC,
      capacity: 80,
      approved: true,
      categoryId: categories[1].id,
      organizerId: providerUser.id,
    },
  });

  await prisma.activityRegistration.createMany({
    data: [
      { userId: users[0].id, activityId: activity1.id },
      { userId: users[1].id, activityId: activity2.id },
    ],
    skipDuplicates: true,
  });

  const post = await prisma.post.create({
    data: {
      authorId: users[0].id,
      content: 'Hoy conoci nuevas amistades en la caminata. Recomendadisimo para mantenerse activo.',
    },
  });

  await prisma.comment.create({
    data: {
      postId: post.id,
      authorId: users[1].id,
      content: 'Excelente plan, me uno a la proxima.',
    },
  });

  await prisma.reaction.create({
    data: {
      postId: post.id,
      userId: users[1].id,
      type: ReactionType.APPLAUSE,
    },
  });

  await prisma.recommendation.create({
    data: {
      fromUserId: users[0].id,
      toUserId: users[1].id,
      message: 'Te recomiendo el taller de respiracion consciente del viernes.',
    },
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: users[0].id,
        title: 'Recordatorio de actividad',
        message: 'Tu caminata inicia en 24 horas.',
        type: 'REMINDER',
      },
      {
        userId: users[1].id,
        title: 'Nueva recomendacion',
        message: 'Maria te envio una recomendacion.',
        type: 'RECOMMENDATION',
      },
    ],
  });

  await prisma.agendaItem.create({
    data: {
      userId: users[0].id,
      title: activity1.title,
      startsAt: activity1.startAt,
      endsAt: activity1.endAt,
      sourceActivityId: activity1.id,
      reminderAt: new Date('2026-04-04T14:00:00.000Z'),
    },
  });

  console.log({ adminId: admin.id, providerId: providerUser.id, users: users.length, categories: categories.length });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
