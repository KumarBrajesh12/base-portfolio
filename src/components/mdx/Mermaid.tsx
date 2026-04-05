'use client';

import { useEffect } from 'react';

export default function Mermaid({ chart, children }: { chart?: string, children?: any }) {
  // Extract chart text from children or chart prop
  const getRawChart = (): string => {
    const content = chart || children;
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) return content.join('\n');
    if (content?.props?.children) {
      if (typeof content.props.children === 'string') return content.props.children;
      if (Array.isArray(content.props.children)) return content.props.children.join('\n');
    }
    return '';
  };

  const rawChart = getRawChart();

  // Clean up common MDX formatting issues (double escaping, illegal semicolons in headers)
  const formattedChart = rawChart
    .replace(/\\n/g, '\n')
    .split('\n')
    .map((line, i) => (i === 0 ? line.trim().replace(/;$/, '') : line))
    .join('\n')
    .trim();

  useEffect(() => {
    const load = async () => {
      try {
        const mermaid = (await import('mermaid')).default;

        mermaid.initialize({
          startOnLoad: true,
          securityLevel: 'loose',
          theme: 'dark',
        });

        // IMPORTANT: run after DOM paint
        setTimeout(() => {
          mermaid.run();
        }, 0);
      } catch (err) {
        console.error('Mermaid initialization error:', err);
      }
    };

    if (formattedChart) {
      load();
    }
  }, [formattedChart]);

  if (!formattedChart) return null;

  return (
    <div className="my-10 p-8 bg-[#1a1a1a] border border-[#272727] rounded-3xl shadow-2xl flex justify-center items-center group hover:border-blue-500/20 transition-all duration-500">
      <div className="mermaid">
        {formattedChart}
      </div>
    </div>
  );
}

