import { formatDate, getPublishedPosts } from '@/utils/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: formatDate(post.published),
    category: post.category,
    tags: post.tags,
    excerpt: post.excerpt,
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
