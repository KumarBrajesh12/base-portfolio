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
    <div className="lg:sticky lg:top-24 h-fit animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center gap-2 mb-4 text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
        <ChevronRight size={14} className="text-blue-500" />
        <span>Important Points</span>
      </div>
      
      <div className="flex flex-wrap lg:flex-col gap-2 relative">
        {/* Subtle vertical line for desktop sidebar */}
        <div className="hidden lg:block absolute left-1 top-0 bottom-0 w-[1px] bg-[#272727]" />
        
        {headings.map((heading, index) => (
          <button
            key={index}
            onClick={() => scrollToId(heading.id)}
            className={`
              px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left
              ${heading.level === 2 
                ? 'bg-[#1a1a1a] text-gray-300 border border-[#333] hover:border-blue-500/50 hover:bg-blue-500/10 lg:pl-4' 
                : 'text-gray-500 border border-transparent hover:text-gray-300 hover:bg-[#1a1a1a] lg:pl-6'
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
