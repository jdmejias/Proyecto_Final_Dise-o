'use client';

import Link from 'next/link';
import { Alert } from '@/components/base/alert';

export default function CommunityError() {
  return (
    <div className="space-y-3">
      <Alert
        title="Error al cargar comunidad"
        description="El feed no esta disponible por el momento. Puedes seguir con agenda, actividades o perfil."
        variant="error"
      />
      <Link href="/dashboard" className="inline-flex btn-secondary text-sm">
        Ir al dashboard
      </Link>
    </div>
  );
}
