'use client';

import { useState } from 'react';
import { Search, Menu, Briefcase, Lock, User, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_INFO } from '@/lib/info';

interface TopicMeta {
  title: string;
  category: string;
  slug: string;
}

const filters = [
  { name: 'All', path: '/' },
  { name: 'Cheat Sheets', path: '/cheat-sheets' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Cloud', path: '/cloud' },
  { name: 'DevOps', path: '/devops' },
  { name: 'Databases', path: '/database' },
  { name: 'Distributed Sys', path: '/distributed-systems' },
  { name: 'Networking', path: '/networking' },
  { name: 'Security', path: '/security' },
];

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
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
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-lg">B</span>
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
                className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-all border ${index === 0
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
      <div className="shrink-0 flex items-center relative">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center font-bold text-sm text-white select-none ring-1 ring-white/10 hover:ring-purple-400 transition-all cursor-pointer"
        >
          U
        </button>

        <AnimatePresence>
          {showProfileMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-12 right-0 w-64 bg-[#121212] border border-[#272727] rounded-xl shadow-2xl overflow-hidden py-2"
            >
              <div className="px-4 py-3 border-b border-[#272727] mb-2 text-left">
                <div className="font-bold text-white text-sm">{PORTFOLIO_INFO.name}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">Software engineer · Full-stack · AWS</div>
              </div>
              <button
                onClick={() => { router.push('/portfolio'); setShowProfileMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-purple-600/10 hover:text-purple-400 transition-colors"
              >
                <Briefcase size={18} />
                Show Portfolio
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 transition-colors">
                <Settings size={18} />
                Settings
              </button>
              <button
                onClick={() => {
                  document.cookie = "brajesh_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
                  router.push('/portfolio');
                  setShowProfileMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors border-t border-[#272727] mt-1"
              >
                <LogOut size={18} />
                Logout (Local Session)
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </header>
  );
}
