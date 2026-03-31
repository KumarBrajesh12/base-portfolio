'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart?: string;
  children?: any;
  [key: string]: any;
}

export default function Mermaid(props: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Auto-detect the chart string whether it comes from props.chart or inner text
  let chartString = props.chart || '';
  if (!chartString && typeof props.children === 'string') {
    chartString = props.children;
  } else if (!chartString && Array.isArray(props.children)) {
    chartString = props.children.join('\\n');
  } else if (!chartString && props.children?.props?.children) {
      chartString = props.children.props.children;
  }

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
    });

    const renderMermaid = async () => {
      try {
        console.log("Rendering Mermaid with chart string:\\n", chartString);
        const id = `mermaid-${Math.random().toString(36).substring(7)}`;
        const { svg: generatedSvg } = await mermaid.render(id, chartString);
        if (!generatedSvg) {
           setError('Generated SVG is empty.');
        }
        setSvg(generatedSvg);
      } catch (err: any) {
        console.error("Failed to render Mermaid chart", err);
        setError(err?.message || 'Error rendering diagram.');
      }
    };

    if (chartString) {
      renderMermaid();
    } else {
      setError(`No chart data provided. Props: ${JSON.stringify(Object.keys(props))}`);
    }
  }, [chartString]);

  return (
    <div className="my-6">
      {error && <div className="text-red-500 mb-2 whitespace-pre-wrap flex flex-col gap-2 p-4 bg-red-950/20 border border-red-900 rounded-lg"><span className="font-bold">Mermaid Validation Error:</span> {error}</div>}
      
      {svg ? (
        <div
          ref={containerRef}
          className="p-6 bg-[#1a1a1a] rounded-xl flex justify-center items-center border border-[#272727] shadow-inner text-gray-300 mermaid-container overflow-x-auto transition-opacity duration-300"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div
          ref={containerRef}
          className="p-6 bg-[#1a1a1a] rounded-xl flex justify-center items-center border border-[#272727] shadow-inner text-gray-400 font-mono text-sm mermaid-container animate-pulse"
        >
          {!error && "Rendering architectural diagram..."}
        </div>
      )}
    </div>
  );
}
