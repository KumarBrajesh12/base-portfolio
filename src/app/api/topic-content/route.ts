import { NextResponse } from 'next/server';
import { getTopicBySlug } from '@/lib/mdx';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    
    if (!slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    // Convert slug (e.g. "/cloud/aws/s3") into array of segments for getTopicBySlug
    const segments = slug.replace(/^\//, '').split('/');
    const topicData = getTopicBySlug(segments);

    if (!topicData || topicData.type !== 'topic') {
      return NextResponse.json({ error: 'Documentation topic not found' }, { status: 404 });
    }

    return NextResponse.json({
      title: topicData.meta.title,
      category: topicData.meta.category,
      content: topicData.content
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
