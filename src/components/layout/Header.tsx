'use client';

import { useState } from 'react';
import { Search, Menu } from 'lucide-react';
import Link from 'next/link';

interface TopicMeta {
  title: string;
  category: string;
  slug: string;
}

const filters = [
  { name: 'All', path: '/' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Cloud', path: '/cloud' },
  { name: 'DevOps', path: '/devops' },
  { name: 'Databases', path: '/database' },
  { name: 'Distributed Sys', path: '/distributed-systems' },
  { name: 'Networking', path: '/networking' },
  { name: 'Security', path: '/security' },
];

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center h-14 px-4 bg-[#0f0f0f] border-b border-[#272727] gap-4">
      {/* 1. Hamburger & Logo Branding */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <button 
          onClick={onMenuClick}
          className="p-2 text-gray-400 hover:bg-[#272727] rounded-lg transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu size={24} />
        </button>
        
        <Link href="/" className="flex items-center gap-2 select-none mr-2 md:mr-6">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-lg">L</span>
          </div>
          <span className="text-white text-xl font-bold font-sans tracking-tight hidden lg:block">
            LearnBase
          </span>
        </Link>
      </div>

      {/* 2. Unified Top Filters (The "Navbar") */}
      <div className="flex-1 relative overflow-hidden h-full flex items-center">
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0f0f0f] to-transparent z-10 pointer-events-none" />
        
        <div className="flex-1 overflow-x-auto scrollbar-hide py-1 px-4">
          <div className="flex items-center gap-2 md:gap-3">
            {filters.map((filter, index) => (
              <Link
                key={filter.name}
                href={filter.path}
                className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-all border ${
                  index === 0
                    ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.1)]'
                    : 'bg-[#272727] text-gray-200 border-[#333] hover:bg-[#3f3f3f] hover:border-[#444]'
                }`}
              >
                {filter.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#0f0f0f] to-transparent z-10 pointer-events-none" />
      </div>
      
      {/* 3. User Profile */}
      <div className="shrink-0 flex items-center">
        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold text-sm text-white select-none ring-1 ring-white/10">
          U
        </div>
      </div>
    </header>
  );
}
