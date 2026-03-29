'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose',
    });

    const renderMermaid = async () => {
      try {
        const id = `mermaid-${Math.random().toString(36).substring(7)}`;
        const { svg: generatedSvg } = await mermaid.render(id, chart);
        setSvg(generatedSvg);
      } catch (err) {
        console.error("Failed to render Mermaid chart", err);
        setSvg('Error rendering diagram.');
      }
    };

    if (chart) {
      renderMermaid();
    }
  }, [chart]);

  return (
    <div
      ref={containerRef}
      className="my-6 p-6 bg-[#1a1a1a] rounded-xl flex justify-center items-center border border-[#272727] shadow-inner text-gray-300 mermaid-container"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
