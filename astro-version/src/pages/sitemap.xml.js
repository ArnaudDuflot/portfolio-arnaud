import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const baseUrl = site?.toString().replace(/\/$/, '') || 'https://arnaudduflot.com';

  const latestTimestamp = Math.max(
    ...projects.map((p) => p.data.publishedAt.getTime())
  );
  const latestDate = new Date(latestTimestamp).toISOString().split('T')[0];

  const urls = [
    {
      loc: `${baseUrl}/`,
      lastmod: latestDate,
      changefreq: 'monthly',
      priority: '1.0',
    },
    ...projects.map((p) => ({
      loc: `${baseUrl}/projects/${p.slug}/`,
      lastmod: p.data.publishedAt.toISOString().split('T')[0],
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
