import { getCollection } from 'astro:content';

// Lightweight JSON index consumed by the global search modal in BaseLayout.
export async function GET() {
  const posts = (await getCollection('blog'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const index = posts.map((p) => ({
    title: p.data.title,
    description: p.data.description,
    category: p.data.category,
    tags: p.data.tags || [],
    url: `/blog/${p.id}`,
    date: p.data.date.toISOString(),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
