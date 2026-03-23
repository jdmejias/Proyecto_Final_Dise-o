"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAdminPosts, moderateAdminPost } from '@/lib/api';
import { CommunityPost } from '@/types/api';
import { MessageSquare, EyeOff, Eye } from 'lucide-react';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAdminPosts()
      .then((result) => setPosts(result))
      .catch(() => setError('No se pudieron cargar las publicaciones.'))
      .finally(() => setLoading(false));
  }, []);

  async function onModerate(post: CommunityPost) {
    try {
      const updated = await moderateAdminPost(post.id, !post.isHidden);
      setPosts((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } catch {
      setError('No se pudo actualizar el estado de moderacion.');
    }
  }

  return (
    <div className="page-shell">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-[#d0f5e8] rounded-2xl flex items-center justify-center shadow-sm">
          <MessageSquare className="w-6 h-6 text-[#0a8f5c]" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-[#1e1b26]">Moderacion Comunitaria</h1>
          <p className="text-[#6b6080]">Supervisa publicaciones para asegurar la convivencia.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger mb-6">{error}</div>}

      <div className="grid gap-4 lg:grid-cols-2">
        {loading ? (
          [...Array(4)].map((_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)
        ) : posts.length === 0 ? (
          <div className="col-span-full text-center py-10 text-[#9b93b0]">
            <p className="font-semibold">No hay publicaciones recientes.</p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="panel-section p-5 flex flex-col group hover:border-[#0a8f5c] transition-all">
               <div className="flex justify-between items-start mb-3">
                 <div className="flex items-center gap-3">
                   <div className="w-9 h-9 rounded-full bg-[#ede8fb] text-[#5f27cd] font-bold text-sm flex items-center justify-center flex-shrink-0">
                     {post.author.fullName.charAt(0)}
                   </div>
                   <span className="font-bold text-[#1e1b26] text-[0.95rem]">{post.author.fullName}</span>
                 </div>
                 <span className={`badge ${post.isHidden ? 'badge-danger' : 'badge-success'}`}>
                   {post.isHidden ? 'Oculta' : 'Visible'}
                 </span>
               </div>
               
               <p className="text-[#42394f] leading-relaxed mb-4 flex-1">"{post.content}"</p>
               
               <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#f0ecfa] mt-auto">
                 <button type="button" onClick={() => onModerate(post)} className={`btn btn-sm ${post.isHidden ? 'bg-[#0a8f5c] text-white hover:bg-[#08734a]' : 'bg-[#fff3d6] text-[#e07b00] hover:bg-[#fce5ab]'}`}>
                   {post.isHidden ? <><Eye className="w-4 h-4" /> Mostrar publicacion</> : <><EyeOff className="w-4 h-4" /> Ocultar publicacion</>}
                 </button>
                 <Link href={`/community/${post.id}`} className="btn btn-sm bg-[#f7f5f2] text-[#42394f] hover:bg-[#e4dff5]">
                   Muro
                 </Link>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
