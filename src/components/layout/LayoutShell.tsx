'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutShellProps {
  children: React.ReactNode;
  topics: any[];
}

export default function LayoutShell({ children, topics }: LayoutShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, []);

  return (
    <div className="bg-[#0f0f0f] min-h-screen">
      {/* Persistent Top Header (Branding + Filters) */}
      <Header onMenuClick={() => setIsSidebarOpen(prev => !prev)} />
      
      <div className="flex pt-14">
        {/* Scrollable Sidebar with Integrated Search */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} topics={topics} />
        
        {/* Main Content Area */}
        <main className={`flex-1 transition-all duration-300 ease-in-out w-full max-w-[100vw] overflow-x-hidden min-h-[calc(100vh-56px)] ${isSidebarOpen ? 'ml-64' : 'ml-16'}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
