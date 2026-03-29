import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { getAllTopics } from '@/lib/mdx';
import LayoutShell from '@/components/layout/LayoutShell';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LearnBase - Master IT Architecture',
  description: 'Your premium static platform for high-performance learning.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const topics = getAllTopics();
  
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0f0f0f] text-gray-100 min-h-screen text-base antialiased selection:bg-blue-500/30 overflow-x-hidden`}>
        <LayoutShell topics={topics}>
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}
