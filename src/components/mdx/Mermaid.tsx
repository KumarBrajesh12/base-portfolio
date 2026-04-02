'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart?: string;
  children?: any;
}

export default function Mermaid({ chart, children }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Extract chart text from children if chart prop is missing
  const getChartString = () => {
    if (chart) return chart;
    if (typeof children === 'string') return children;
    if (Array.isArray(children)) return children.join('\n');
    if (children?.props?.children) return children.props.children;
    return '';
  };

  const chartString = getChartString().trim();

  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;

    const renderMermaid = async () => {
      if (!chartString || typeof window === 'undefined') return;
      
      try {
        const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
        // Initialize mermaid before first render if not already
        mermaid.initialize({
          startOnLoad: false,
          theme: 'dark',
          securityLevel: 'loose',
          fontFamily: 'Inter, sans-serif',
          themeVariables: {
            background: '#1a1a1a',
            primaryColor: '#3b82f6',
            secondaryColor: '#6366f1',
            mainBkg: '#1a1a1a',
            nodeBorder: '#303030',
            lineColor: '#60a5fa',
            textColor: '#e5e7eb',
          }
        });

        const result = await mermaid.render(id, chartString);
        
        // Handle result being either string (older) or { svg } object (newer)
        const svgContent = typeof result === 'string' ? result : (result as any).svg;

        if (svgContent) {
          setSvg(svgContent);
          setError('');
        }
      } catch (err: any) {
        console.error("Mermaid Render Error:", err);
        setError(err?.message || 'Check your Mermaid syntax. Make sure graph/flowchart is specified.');
      }
    };

    renderMermaid();
  }, [chartString]);

  return (
    <div className="my-10 group">
      {error ? (
        <div className="p-4 bg-red-950/20 border border-red-900/50 rounded-xl text-red-400 text-sm font-mono whitespace-pre-wrap">
          <div className="font-bold flex items-center gap-2 mb-2">
            <span className="bg-red-500 w-2 h-2 rounded-full animate-pulse" />
            Mermaid Syntax Error
          </div>
          {error}
        </div>
      ) : svg ? (
        <div 
          className="p-8 bg-[#1a1a1a] rounded-2xl flex justify-center items-center border border-[#272727] shadow-xl overflow-hidden transition-all duration-500 hover:border-blue-500/30 hover:shadow-blue-500/5 group-hover:scale-[1.01]"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="p-8 bg-[#1a1a1a] rounded-2xl flex flex-col justify-center items-center gap-4 border border-[#272727] animate-pulse">
          <div className="w-12 h-12 rounded-full border-2 border-t-blue-500 border-transparent animate-spin" />
          <p className="text-gray-500 text-sm font-medium">Generating architectural diagram...</p>
        </div>
      )}
    </div>
  );
}
