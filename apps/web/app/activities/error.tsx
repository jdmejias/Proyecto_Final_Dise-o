'use client';

import Link from 'next/link';
import { Alert } from '@/components/base/alert';

export default function ActivitiesError() {
  return (
    <div className="space-y-3">
      <Alert
        title="No fue posible cargar actividades"
        description="Mostramos una incidencia temporal. Puedes continuar con otras secciones mientras se restablece la conexion."
        variant="error"
      />
      <Link href="/dashboard" className="inline-flex btn-secondary text-sm">
        Volver al dashboard
      </Link>
    </div>
  );
}
