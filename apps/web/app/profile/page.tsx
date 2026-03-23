import Link from 'next/link';
import { getMyProfile } from '@/lib/api';
import { Edit, MapPin, Heart, User } from 'lucide-react';

export default async function ProfilePage() {
  const profile = await getMyProfile().catch(() => null);

  if (!profile) {
    return (
      <div className="page-shell">
        <div className="text-center py-20">
          <p className="text-[#6b6080]">No se pudo cargar tu perfil. <Link href="/auth/login" className="text-[#5f27cd] font-bold">Inicia sesion</Link></p>
        </div>
      </div>
    );
  }

  const initial = profile.fullName?.charAt(0)?.toUpperCase() ?? 'U';

  return (
    <div className="page-shell-narrow">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-[#1e1b26]">Mi Perfil</h1>
        <Link href="/profile/edit" className="btn btn-secondary !min-h-[44px] !px-5 !text-sm">
          <Edit className="w-4 h-4" /> Editar perfil
        </Link>
      </div>

      <div className="card p-8 mb-5">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center text-white font-black text-4xl flex-shrink-0 shadow-lg">
            {initial}
          </div>
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <h2 className="text-2xl font-black text-[#1e1b26]">{profile.fullName}</h2>
            <p className="text-[#9b93b0]">{profile.email}</p>
            {(profile.city || profile.ageRange) && (
              <div className="flex items-center justify-center sm:justify-start gap-4 text-[#6b6080]">
                {profile.city && <span className="flex items-center gap-1.5 text-sm"><MapPin className="w-4 h-4" />{profile.city}</span>}
                {profile.ageRange && <span className="flex items-center gap-1.5 text-sm"><User className="w-4 h-4" />{profile.ageRange} anios</span>}
              </div>
            )}
            {profile.role && (
              <span className="badge self-center sm:self-start">
                {profile.role === 'ADMIN' ? 'Coordinador' : profile.role === 'PROVIDER' ? 'Proveedor Aliado' : 'Miembro 55+'}
              </span>
            )}
          </div>
        </div>
      </div>

      {profile.bio && (
        <div className="panel-section mb-5">
          <h3 className="font-bold text-[#1e1b26] mb-2">Sobre mi</h3>
          <p className="text-[#6b6080] leading-relaxed">{profile.bio}</p>
        </div>
      )}

      {Array.isArray(profile.interests) && profile.interests.length > 0 && (
        <div className="panel-section mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-[#5f27cd]" />
            <h3 className="font-bold text-[#1e1b26]">Mis intereses</h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {(profile.interests as string[]).map((i) => (
              <span key={i} className="badge badge-brand">{i}</span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Link href="/activities" className="btn btn-primary flex-1 text-center">Ver actividades</Link>
        <Link href="/calendar" className="btn btn-secondary flex-1 text-center">Mi agenda</Link>
      </div>
    </div>
  );
}
