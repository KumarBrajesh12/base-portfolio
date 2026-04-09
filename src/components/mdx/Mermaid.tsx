'use client';

import { useEffect, useRef, useState } from 'react';

export default function Mermaid({ chart, children }: { chart?: string; children?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Automatically determine if we should use `chart` or `children`
  const chartData = chart || children;

  useEffect(() => {
    if (!chartData || !ref.current) return;

    let isMounted = true;

    import('mermaid').then(({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        securityLevel: 'loose',
      });

      const renderDiagram = async () => {
        try {
          const id = `mermaid-${Math.floor(Math.random() * 10000000)}`;
          const { svg } = await mermaid.render(id, chartData);
          if (ref.current && isMounted) {
            ref.current.innerHTML = svg;
          }
        } catch (err: any) {
          console.error('Mermaid render error:', err);
          if (isMounted) {
            setHasError(true);
            setErrorMsg(err?.message || String(err));
          }
        }
      };

      renderDiagram();
    });

    return () => {
      isMounted = false;
    };
  }, [chartData]);

  return (
    <div className="my-10 p-6 bg-[#1a1a1a] rounded-xl overflow-x-auto border border-gray-800">
      {!chartData ? (
        <div className="text-yellow-400 font-mono text-xs">Waiting for chart data... (prop is empty)</div>
      ) : hasError ? (
        <div className="text-red-400 font-mono text-xs whitespace-pre-wrap">
          <strong>Diagram Parse Error:</strong>
          <br /><br />
          {errorMsg}
          <br /><br />
          <strong>Raw Chart Passed from MDX:</strong>
          <br />
          {chartData}
        </div>
      ) : (
        <div ref={ref} className="flex justify-center items-center min-h-[50px]" />
      )}
    </div>
  );
}