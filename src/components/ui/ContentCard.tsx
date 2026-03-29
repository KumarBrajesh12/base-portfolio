import Link from 'next/link';
import { FileText } from 'lucide-react';

interface ContentCardProps {
  title: string;
  category: string;
  description: string;
  slug: string;
  icon?: string;
}

export default function ContentCard({ title, category, description, slug, icon }: ContentCardProps) {
  return (
    <Link href={slug} className="group block">
      <div className="bg-[#1a1a1a] aspect-video rounded-xl overflow-hidden relative mb-3 ring-1 ring-white/5 group-hover:ring-white/20 transition-all flex items-center justify-center p-8">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/10 transition-colors" />
        {icon ? (
          <img 
            src={icon} 
            alt={title} 
            className="w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-500 rounded shadow-2xl relative z-10"
          />
        ) : (
          <FileText size={48} className="text-gray-500 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300 relative z-10" />
        )}
      </div>
      <div className="flex gap-3 px-1">
        <div className="flex-1">
          <h3 className="text-gray-100 font-semibold text-base line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 text-sm mt-1 mb-1">{category}</p>
          <div className="flex items-center text-gray-500 text-xs gap-1">
            <span className="line-clamp-2">{description}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
