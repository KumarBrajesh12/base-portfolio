'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutShellProps {
  children: React.ReactNode;
  topics: any[];
}

export default function LayoutShell({ children, topics }: LayoutShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="bg-[#0f0f0f] min-h-screen">
      {/* Persistent Top Header (Branding + Filters) */}
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      
      <div className="flex pt-14">
        {/* Scrollable Sidebar with Integrated Search */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} topics={topics} />
        
        {/* Main Content Area */}
        <main className="flex-1 md:ml-64 w-full max-w-[100vw] overflow-x-hidden min-h-[calc(100vh-56px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
