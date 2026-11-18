import { createFileRoute } from '@tanstack/react-router';
import { siteConfig } from '@/lib/site-config';
export const Route = createFileRoute('/sitemap.xml')({
 server: { handlers: { GET: ({ request }) => {
  const origin = siteConfig.canonicalOrigin || new URL(request.url).origin;
  const urls = ['/', '/politica-de-privacidade', '/aviso-legal'].map(path => `<url><loc>${new URL(path, origin).href.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
 } } },
});