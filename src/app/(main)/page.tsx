import ContentCard from '@/components/ui/ContentCard';
import { getAllTopics } from '@/lib/mdx';

export default function Home() {
  const topics = getAllTopics();

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6 text-white tracking-tight">All Documentation</h1>
      {topics.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {topics.map((topic) => (
            <ContentCard key={topic.slug} {...topic} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-[#121212] rounded-2xl border border-[#272727] border-dashed">
          <p className="text-gray-500 font-medium">No documentation modules found.</p>
          <p className="text-gray-600 text-sm mt-1">Add .mdx files to the content directory to get started.</p>
        </div>
      )}
    </div>
  );
}
