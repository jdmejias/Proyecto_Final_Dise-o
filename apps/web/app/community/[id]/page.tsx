import Link from 'next/link';
import { getPostById } from '@/lib/api';
import { ArrowLeft, MessageCircle, Heart, Send } from 'lucide-react';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CommunityPostDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await getPostById(id);

  return (
    <div className="page-shell-narrow">
      <div className="mb-6">
        <Link href="/community" className="btn btn-ghost !px-4 !min-h-[40px] text-sm group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Volver al muro
        </Link>
      </div>

      <div className="panel-section p-8 mb-8 border-none bg-white shadow-md">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
            {post.author.fullName.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-[#1e1b26] text-[1.1rem]">{post.author.fullName}</p>
            <p className="text-[#9b93b0] text-sm">Miembro 55+ · Comunidad compartida</p>
          </div>
        </div>

        <p className="text-[1.15rem] leading-relaxed text-[#42394f] mb-8 whitespace-pre-line">{post.content}</p>

        <div className="flex items-center gap-6 pt-5 border-t border-[#f0ecfa]">
          <div className="flex items-center gap-2 text-[#e07b00] font-semibold">
            <Heart className="w-6 h-6 fill-current" />
            <span>{post.reactions?.length ?? 0} Me gusta</span>
          </div>
          <div className="flex items-center gap-2 text-[#6b6080] font-semibold">
            <MessageCircle className="w-6 h-6" />
            <span>{post.comments?.length ?? 0} Comentarios</span>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-xl font-bold text-[#1e1b26] mb-6">Comentarios</h3>
        {post.comments?.length > 0 ? (
          <div className="flex flex-col gap-5">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#ede8fb] text-[#5f27cd] flex items-center justify-center font-bold text-sm flex-shrink-0 mt-1">
                  {comment.author.fullName.charAt(0)}
                </div>
                <div className="flex-1 bg-[#f7f5f2] rounded-2xl rounded-tl-none p-5">
                  <p className="font-bold text-[#1e1b26] text-[0.95rem] mb-1">{comment.author.fullName}</p>
                  <p className="text-[#42394f] leading-relaxed text-[0.95rem]">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#6b6080] italic">Aun no hay comentarios. Se el primero en responder!</p>
        )}
      </div>

      <div className="panel-section bg-[#f7f4fe] border-none p-6">
        <h4 className="font-bold text-[#1e1b26] mb-3">Tu respuesta</h4>
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" className="input-modern flex-1 bg-white" placeholder="Escribe un comentario respetuoso..." />
          <button className="btn btn-primary sm:w-auto w-full">
            <Send className="w-4 h-4" /> Comentar
          </button>
        </div>
      </div>
    </div>
  );
}
