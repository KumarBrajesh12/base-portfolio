import { getAllTopics } from '@/lib/mdx';
import AudioReaderClient from '@/components/notes/AudioReaderClient';

export const metadata = {
  title: 'Audio Text Reader - LearnBase',
  description: 'Convert library topics and custom scripts into interactive read-along text panels with premium voice parameters.',
};

export default function AudioReaderPage() {
  const topics = getAllTopics();

  return (
    <div className="h-full">
      <AudioReaderClient topics={topics} />
    </div>
  );
}
