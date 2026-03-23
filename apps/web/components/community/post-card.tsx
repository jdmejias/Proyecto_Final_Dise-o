import Link from 'next/link';
import type { CommunityPost } from '@/types/api';
import { MessageCircle, Heart } from 'lucide-react';

export function PostCard({ post }: { post: CommunityPost }) {
  return (
    <div className="panel-section group hover:border-[#5f27cd] transition-colors p-6">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
          {post.author.fullName.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-[#1e1b26] text-[1.05rem]">{post.author.fullName}</p>
          <p className="text-[#9b93b0] text-sm">Miembro 55+ · Hace unas horas</p>
        </div>
      </div>
      
      <p className="text-[1.1rem] leading-relaxed text-[#42394f] mb-6 whitespace-pre-line">{post.content}</p>
      
      <div className="flex items-center gap-6 pt-4 border-t border-[#f0ecfa]">
        <button className="flex items-center gap-2 text-[#6b6080] hover:text-[#e07b00] transition-colors font-semibold">
          <Heart className="w-5 h-5" />
          <span>{post.reactions?.length ?? 0}</span>
        </button>
        <Link href={`/community/${post.id}`} className="flex items-center gap-2 text-[#6b6080] hover:text-[#5f27cd] transition-colors font-semibold">
          <MessageCircle className="w-5 h-5" />
          <span>{post.comments?.length ?? 0}</span>
        </Link>
      </div>
    </div>
  );
}
