import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import assets from './assets.json';

const contentDirectory = path.join(process.cwd(), 'content');
const techLogos = assets.tech_logos as Record<string, string>;

export interface TopicMeta {
  title: string;
  category: string;
  description: string;
  slug: string;
  icon?: string;
}

export interface Heading {
  level: number;
  text: string;
  id: string;
}

const slugify = (text: string) => 
  text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  const regex = /^#{2,3}\s+(.*)$/gm;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const level = match[0].split(' ')[0].length;
    const text = match[1].trim();
    headings.push({
      level,
      text,
      id: slugify(text)
    });
  }

  return headings;
}

let topicsCache: TopicMeta[] | null = null;

export function getAllTopics(): TopicMeta[] {
  if (topicsCache) return topicsCache;

  const topics: TopicMeta[] = [];
  
  // Recursively read directory
  function readDir(dir: string, currentCategory = '') {
    if (!fs.existsSync(dir)) return;
    
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        readDir(fullPath, entry.name); // Using directory name as category or subcategory
      } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);
        
        // Ex: content/cloud/aws/s3.mdx -> slug: /cloud/aws/s3
        const relativePath = path.relative(contentDirectory, fullPath);
        const slug = '/' + relativePath.replace(/\\/g, '/').replace(/\.mdx$/, '');
        
        let icon = data.icon || '';
        
        if (!icon) {
          // Attempt to find a matching logo from the JSON based on title keywords
          const title = data.title || entry.name.replace('.mdx', '');
          const match = Object.keys(techLogos).find(key => 
            title.toLowerCase().includes(key.toLowerCase())
          );
          if (match) icon = techLogos[match];
        }

        topics.push({
          title: data.title || entry.name.replace('.mdx', ''),
          category: data.category || currentCategory,
          description: data.description || 'No description provided.',
          slug,
          icon,
        });
      }
    }
  }

  readDir(contentDirectory);
  topicsCache = topics;
  return topics;
}

export function getTopicBySlug(slugPath: string[]) {
  const relPath = path.join(...slugPath);
  const fullPath = path.join(contentDirectory, relPath);
  const mdxPath = fullPath + '.mdx';
  
  // Case A: Exact MDX file exists (Topic)
  if (fs.existsSync(mdxPath) && fs.lstatSync(mdxPath).isFile()) {
    const fileContents = fs.readFileSync(mdxPath, 'utf8');
    const { data, content } = matter(fileContents);
    return {
      type: 'topic' as const,
      meta: data as Omit<TopicMeta, 'slug'>,
      content,
      headings: extractHeadings(content)
    };
  }
  
  // Case B: Directory exists (Category)
  if (fs.existsSync(fullPath) && fs.lstatSync(fullPath).isDirectory()) {
    const allTopics = getAllTopics();
    const categorySlug = '/' + slugPath.join('/');
    const filtered = allTopics.filter(t => t.slug.startsWith(categorySlug + '/'));
    
    return {
      type: 'category' as const,
      title: slugPath[slugPath.length - 1].toUpperCase(),
      topics: filtered
    };
  }
  
  return null;
}
