import { getAllTopics } from '@/lib/mdx';
import LayoutShell from '@/components/layout/LayoutShell';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const topics = getAllTopics();
  
  return (
    <LayoutShell topics={topics}>
      {children}
    </LayoutShell>
  );
}
