import { notFound } from 'next/navigation';
import { getTopicBySlug } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import Mermaid from '@/components/mdx/Mermaid';
import ArchitectureFlow from '@/components/mdx/ArchitectureFlow';
import VisitTracker from '@/components/mdx/VisitTracker';
import ShortcutPills from '@/components/ui/ShortcutPills';
import ContentCard from '@/components/ui/ContentCard';
import TopicReaderOverlay from '@/components/ui/TopicReaderOverlay';

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

export default async function TopicPage({ params }: { params: { slug: string[] } }) {
  const { slug } = params;
  const data = getTopicBySlug(slug);

  if (!data) {
    notFound();
  }

  // Case 1: Render Topic (MDX)
  if (data.type === 'topic') {
    const { meta, content, headings } = data;
    const mdxOptions = {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [rehypePrettyCode, { theme: 'github-dark' }]
        ] as any
      }
    };

    const getChildText = (children: any): string => {
      if (typeof children === 'string') return children;
      if (Array.isArray(children)) return children.map(getChildText).join('');
      if (children?.props?.children) return getChildText(children.props.children);
      return '';
    };

    const components = {
      pre: (props: any) => <pre className="p-4 rounded-lg overflow-x-auto bg-[#1a1a1a]" {...props} />,
      h2: (props: any) => (
        <h2 id={slugify(getChildText(props.children))} {...props} />
      ),
      h3: (props: any) => (
        <h3 id={slugify(getChildText(props.children))} {...props} />
      ),
      Mermaid,
      ArchitectureFlow,
    };

    return (
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <VisitTracker visit={{ slug: `/${slug.join('/')}`, title: meta.title, category: meta.category, description: meta.description || '' }} />
        
        <div className="relative">
          {/* Main Content: Scrolled freely */}
          <div className="lg:mr-72 min-w-0">
            <header className="mb-6 md:mb-10">
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2">
                {meta.title}
              </h1>
              <div className="flex items-center justify-between gap-3 text-sm text-gray-400 flex-wrap">
                <span className="bg-[#272727] px-2.5 py-1 rounded-md text-gray-300">
                  {meta.category}
                </span>
                <TopicReaderOverlay text={content} title={meta.title} category={meta.category} />
              </div>
            </header>

            {/* Mobile View: Shortcuts above content */}
            <div className="lg:hidden mb-8">
              {headings && <ShortcutPills headings={headings} />}
            </div>

            <div className="prose prose-invert prose-blue max-w-none prose-headings:font-bold prose-h1:text-2xl md:prose-h1:text-3xl prose-h2:text-xl md:prose-h2:text-2xl prose-h3:text-lg md:prose-h3:text-xl prose-a:text-blue-400 prose-pre:bg-[#1a1a1a] prose-h2:scroll-mt-24 prose-h3:scroll-mt-24">
              <MDXRemote
                source={content}
                options={mdxOptions}
                components={components}
              />
            </div>
          </div>

          {/* Persistent Shortcuts Sidebar: Fixed to screen */}
          <aside className="hidden lg:block">
            {headings && <ShortcutPills headings={headings} />}
          </aside>
        </div>
      </div>
    );
  }

  // Case 2: Render Category Listing
  return (
    <div className="p-4 md:p-6">
      <header className="mb-8 md:mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
          {data.title} Learning Path
        </h1>
        <p className="text-gray-400 text-sm md:text-base">Explore all topics in this category.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {data.topics.map((topic) => (
          <ContentCard key={topic.slug} {...topic} />
        ))}
      </div>

      {data.topics.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No topics found in this category yet.
        </div>
      )}
    </div>
  );
}
