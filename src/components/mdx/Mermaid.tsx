'use client';

import { useEffect, useRef } from 'react';

export default function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        const mermaid = (await import('mermaid')).default;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'dark',
        });

        if (ref.current) {
          const id = `mermaid-${Date.now()}`;
          const { svg } = await mermaid.render(id, chart);
          ref.current.innerHTML = svg;
        }
      } catch (err) {
        console.error('Mermaid render error:', err);
      }
    };

    if (chart) renderDiagram();
  }, [chart]);

  return (
    <div className="my-10 p-6 bg-[#1a1a1a] rounded-xl">
      <div ref={ref} />
    </div>
  );
}