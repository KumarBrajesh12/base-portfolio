'use client';

import { Heading } from '@/lib/mdx';
import { ChevronRight } from 'lucide-react';

interface ShortcutPillsProps {
  headings: Heading[];
}

export default function ShortcutPills({ headings }: ShortcutPillsProps) {
  if (!headings || headings.length === 0) return null;

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="
      lg:fixed lg:right-6 lg:top-24 lg:w-64 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto 
      animate-in fade-in slide-in-from-right-4 duration-500 custom-scrollbar
      z-30
    ">
      <div className="flex items-center gap-2 mb-4 text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
        <ChevronRight size={14} className="text-blue-500" />
        <span>Important Points</span>
      </div>
      
      <div className="flex flex-wrap lg:flex-col gap-2 pr-2">
        {headings.map((heading, index) => (
          <button
            key={index}
            onClick={() => scrollToId(heading.id)}
            className={`
              px-4 py-2.5 rounded-xl text-xs font-medium transition-all text-left border
              ${heading.level === 2 
                ? 'bg-[#1a1a1a]/50 text-gray-200 border-[#333] hover:border-blue-500/50 hover:bg-blue-500/10' 
                : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:bg-[#1a1a1a] ml-3'
              }
            `}
          >
            {heading.text}
          </button>
        ))}
      </div>
    </div>
  );
}
