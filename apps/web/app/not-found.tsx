import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page-shell flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-20 h-20 bg-[#f7f4fe] rounded-full flex items-center justify-center mb-6 shadow-sm">
        <ShieldAlert className="w-10 h-10 text-[#5f27cd]" />
      </div>
      <h1 className="text-4xl lg:text-5xl font-black text-[#1e1b26] mb-4 text-center">Pagina no encontrada</h1>
      <p className="text-xl text-[#6b6080] mb-8 text-center max-w-md leading-relaxed">
        La ruta que buscas no existe o ha sido movida. No te preocupes, puedes volver atras y seguir explorando.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
        <Link href="/" className="btn btn-primary !px-8 text-lg">
          Regresar al inicio
        </Link>
        <Link href="/dashboard" className="btn btn-secondary !px-8 text-lg bg-white">
          Ir a mi panel
        </Link>
      </div>
    </div>
  );
}
