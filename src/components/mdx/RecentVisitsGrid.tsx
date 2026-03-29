'use client';

import { useRecentVisits } from '@/hooks/useRecentVisits';
import ContentCard from '@/components/ui/ContentCard';

export default function RecentVisitsGrid() {
  const { visits } = useRecentVisits();

  return (
    <>
      <h1 className="text-2xl font-bold mb-6 text-white">Recent Visits</h1>
      {visits.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visits.map((topic) => (
            <ContentCard key={topic.slug} {...topic} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl mb-2">Your history is empty.</p>
          <p className="text-sm">Start reading topics and they will appear here!</p>
        </div>
      )}
    </>
  );
}
