'use client';

import React, { useState, useEffect } from 'react';
import { Headphones, X, Volume2 } from 'lucide-react';
import AudioTextReader from './AudioTextReader';
import { stripMarkdown } from '@/lib/markdownStripper';

interface TopicReaderOverlayProps {
  text: string;
  title: string;
  category: string;
}

export default function TopicReaderOverlay({ text, title, category }: TopicReaderOverlayProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cleanedText, setCleanedText] = useState('');

  // Clean the markdown content on mount or prop change
  useEffect(() => {
    setCleanedText(stripMarkdown(text));
  }, [text]);

  return (
    <>
      {/* 1. Glassmorphic Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 hover:from-cyan-500/20 hover:to-purple-500/20 text-cyan-400 hover:text-cyan-300 px-4 py-2 rounded-xl text-sm font-semibold border border-cyan-500/20 hover:border-cyan-500/40 transition-all shadow-lg hover:shadow-cyan-500/5 select-none shrink-0"
      >
        <Headphones size={16} className="animate-pulse" />
        Listen to Article
      </button>

      {/* 2. Slide-Over Side Drawer */}
      <div 
        className={`fixed top-14 right-0 h-[calc(100vh-3.5rem)] w-full sm:w-[500px] z-40 transition-all duration-300 ease-in-out shadow-2xl flex flex-col border-l border-[#272727] bg-[#0c0c0c]/95 backdrop-blur-xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#272727] flex justify-between items-center bg-[#121212]/80 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Volume2 className="text-cyan-500" size={18} />
            <span className="text-sm font-bold text-gray-200">Audio Assistant Playback</span>
          </div>
          
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-[#272727] rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Close Drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Body - renders AudioTextReader when open to enable lifecycle synthesis cleanups */}
        <div className="flex-1 overflow-hidden p-4 bg-gradient-to-b from-[#121212]/30 to-[#0c0c0c]/30">
          {isOpen ? (
            <AudioTextReader 
              text={cleanedText} 
              title={title} 
              category={category} 
            />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-600 text-sm">
              Reader suspended.
            </div>
          )}
        </div>
      </div>
      
      {/* 3. Backdrop overlay when drawer is open (only clickable on desktop to close, doesn't block scroll) */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 top-14 bg-black/40 z-30 transition-opacity duration-300 md:block hidden"
        />
      )}
    </>
  );
}
