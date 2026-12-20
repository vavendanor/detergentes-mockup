import { SITE } from '../data/site.js';
import { products } from '../data/products.js';
import { posts } from '../data/blog.js';
import { legal } from '../data/legal.js';
export function GET() {
  const urls = ['/', '/empresas', '/blog', '/arrepentimiento', '/baja', ...products.map((p) => p.href), ...posts.map((p) => '/blog/' + p.slug), ...Object.keys(legal).map((k) => '/legales/' + k)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
