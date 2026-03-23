import Link from 'next/link';
import { getPosts } from '@/lib/api';
import { PostCard } from '@/components/community/post-card';
import { Plus, Users, MessageCircle } from 'lucide-react';

export default async function CommunityPage() {
  const posts = await getPosts().catch(() => []);

  return (
    <div className="page-shell">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="badge badge-brand mb-3">Comunidad</div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Muro de la Comunidad</h1>
          <p className="text-[#6b6080] mt-1">Comparte historias, experiencias y conecta con otros miembros.</p>
        </div>
        <Link href="/community/create" className="btn btn-primary !px-6 whitespace-nowrap">
          <Plus className="w-5 h-5" /> Nueva Publicacion
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {posts.length > 0 ? (
            <div className="flex flex-col gap-5">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[#f7f4fe] rounded-full flex items-center justify-center mx-auto mb-5">
                <MessageCircle className="w-10 h-10 text-[#9b93b0]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e1b26] mb-2">Aun no hay publicaciones</h3>
              <p className="text-[#6b6080] mb-6">Se el primero en compartir algo con la comunidad.</p>
              <Link href="/community/create" className="btn btn-primary !px-8">
                <Plus className="w-5 h-5" /> Crear publicacion
              </Link>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="panel-section">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#ede8fb] rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-[#5f27cd]" />
              </div>
              <h3 className="font-bold text-[#1e1b26]">Nuestra comunidad</h3>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between py-2 border-b border-[#f0ecfa]">
                <span className="text-[#6b6080]">Miembros totales</span>
                <span className="font-bold text-[#1e1b26]">+5.000</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#f0ecfa]">
                <span className="text-[#6b6080]">Publicaciones</span>
                <span className="font-bold text-[#1e1b26]">{posts.length}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#6b6080]">Activos hoy</span>
                <span className="font-bold text-[#0a8f5c]">Online</span>
              </div>
            </div>
          </div>

          <div className="panel-section">
            <h3 className="font-bold text-[#1e1b26] mb-3">Reglas de convivencia</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#6b6080]">
              {['Respeto y amabilidad siempre', 'No compartas informacion personal sensible', 'Contenido positivo y constructivo', 'No spam ni publicidad no autorizada'].map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="text-[#5f27cd] font-bold mt-0.5">+</span> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
