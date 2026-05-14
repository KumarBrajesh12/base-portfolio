'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Cloud, Server, Database, Shield, Settings, PenLine, History, X, Menu, Search, Globe, Layers, Share2, Brain, Terminal, Binary } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Recent', href: '/recent', icon: History },
  { name: 'My Notes', href: '/my-notes', icon: PenLine },
  { name: 'Cheat Sheets', href: '/cheat-sheets', icon: Terminal },
  { name: 'DSA', href: '/data-structures-algorithms', icon: Binary },
  { name: 'Architecture', href: '/architecture', icon: Layers },
  { name: 'AI/ML', href: '/aiml', icon: Brain },
  { name: 'Cloud', href: '/cloud', icon: Cloud },
  { name: 'Databases', href: '/database', icon: Database },
  { name: 'DevOps', href: '/devops', icon: Server },
  { name: 'Distributed Sys', href: '/distributed-systems', icon: Share2 },
  { name: 'Networking', href: '/networking', icon: Globe },
  { name: 'Security', href: '/security', icon: Shield },
];

interface TopicMeta {
  title: string;
  category: string;
  slug: string;
}

export default function Sidebar({ isOpen, setIsOpen, topics = [] }: { isOpen: boolean; setIsOpen: (val: boolean) => void, topics?: TopicMeta[] }) {
  const [query, setQuery] = useState('');
  
  const results = query
    ? topics.filter(t => 
        t.title.toLowerCase().includes(query.toLowerCase()) || 
        t.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  // Handle Keyboard shortcuts (Esc to close)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        if (isOpen) setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  return (
      <aside className={`
        fixed left-0 top-14 h-[calc(100vh-3.5rem)] bg-[#0f0f0f] border-r border-[#272727] z-40 transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64' : 'w-16'} 
        flex flex-col overflow-hidden
      `}>
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 custom-scrollbar">
          {/* Sidebar Search Bar */}
          <div className={`relative mb-6 px-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="flex items-center w-full bg-[#121212] border border-[#303030] rounded-xl px-4 py-2 focus-within:border-blue-500/50 focus-within:bg-black focus-within:ring-1 focus-within:ring-blue-500/20 transition-all shadow-inner">
              <Search size={18} className="text-gray-500 mr-2 shrink-0" />
              <input 
                type="text"
                className="bg-transparent w-full outline-none text-white placeholder-[#555] text-sm"
                placeholder="Search notes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            {query && (
              <div className="absolute top-12 left-0 right-0 bg-[#1e1e1e] rounded-xl border border-[#333] shadow-2xl overflow-hidden py-1 z-[60] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="max-h-[300px] overflow-y-auto">
                  {results.length > 0 ? results.map((r, i) => (
                    <Link 
                      key={i} 
                      href={r.slug} 
                      onClick={() => { setQuery(''); setIsOpen(false); }} 
                      className="block px-4 py-2.5 hover:bg-blue-600/10 group transition-colors border-l-2 border-transparent hover:border-blue-500"
                    >
                      <div className="font-semibold text-white text-sm truncate group-hover:text-blue-400 transition-colors">{r.title}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">{r.category}</div>
                    </Link>
                  )) : (
                    <div className="px-4 py-6 text-gray-600 text-[10px] uppercase text-center font-bold tracking-widest">
                      No matches found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => { if(window.innerWidth < 768) setIsOpen(false); }}
                  className="flex items-center gap-4 px-3 py-3 mx-2 rounded-lg text-gray-200 hover:bg-[#272727] transition-colors whitespace-nowrap overflow-hidden"
                >
                  <div className="shrink-0"><Icon size={20} className="text-gray-400" /></div>
                  <span className={`text-sm font-medium transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto py-4 border-t border-[#272727]">
          <button className="flex items-center gap-4 px-3 py-3 mx-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-[#272727] transition-colors w-[calc(100%-16px)] overflow-hidden whitespace-nowrap">
            <div className="shrink-0"><Settings size={20} /></div>
            <span className={`text-sm font-medium transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>Settings</span>
          </button>
        </div>
      </aside>
  );
}
