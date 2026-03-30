'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
    });

    const renderMermaid = async () => {
      try {
        console.log("Rendering Mermaid with chart string:\\n", chart);
        const id = `mermaid-${Math.random().toString(36).substring(7)}`;
        const { svg: generatedSvg } = await mermaid.render(id, chart);
        if (!generatedSvg) {
           setError('Generated SVG is empty.');
        }
        setSvg(generatedSvg);
      } catch (err: any) {
        console.error("Failed to render Mermaid chart", err);
        setError(err?.message || 'Error rendering diagram.');
      }
    };

    if (chart) {
      renderMermaid();
    } else {
      setError("No chart data provided.");
    }
  }, [chart]);

  return (
    <div className="my-6">
      {error && <div className="text-red-500 mb-2 whitespace-pre-wrap">{error}\n\nRaw Chart:\n{chart}</div>}
      <div
        ref={containerRef}
        className="p-6 bg-[#1a1a1a] rounded-xl flex justify-center items-center border border-[#272727] shadow-inner text-gray-300 mermaid-container overflow-x-auto"
        dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
      >
        {!svg && !error && "Rendering..."}
      </div>
    </div>
  );
}
