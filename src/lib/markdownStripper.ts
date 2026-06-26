/**
 * Utility to strip markdown formatting, code blocks, HTML/JSX tags,
 * and frontmatter from MDX content to prepare it for clean speech synthesis.
 */
export function stripMarkdown(mdText: string): string {
  if (!mdText) return '';

  let text = mdText;

  // 1. Remove YAML frontmatter if present
  text = text.replace(/^---[\s\S]*?---\n*/, '');

  // 2. Remove code blocks (e.g. ```typescript ... ```) completely to keep reading natural
  text = text.replace(/```[\s\S]*?```/g, '');

  // 3. Remove inline JSX/HTML/MDX tags (e.g., <Mermaid />, <ArchitectureFlow>...</ArchitectureFlow>)
  // Captures both self-closing and paired tags
  text = text.replace(/<[^>]*>?/gm, '');

  // 4. Remove header prefixes (e.g., #, ##, ###) but keep the header text
  text = text.replace(/^#{1,6}\s+(.*)$/gim, '$1');

  // 5. Remove bold/italic markup
  text = text.replace(/(\*\*|__)(.*?)\1/g, '$2');
  text = text.replace(/(\*|_)(.*?)\1/g, '$2');

  // 6. Remove inline code ticks
  text = text.replace(/`([^`]+)`/g, '$1');

  // 7. Remove image markup but keep alternative text
  text = text.replace(/!\[([^\]]*)\]\([^\)]+\)/g, '$1');

  // 8. Remove link markup but keep link anchor text
  text = text.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1');

  // 9. Remove lists bullet points and numbering prefixes
  text = text.replace(/^\s*[-*+]\s+/gm, '');
  text = text.replace(/^\s*\d+\.\s+/gm, '');

  // 10. Clean up extra spaces/newlines
  text = text.replace(/\n{3,}/g, '\n\n');

  return text.trim();
}
