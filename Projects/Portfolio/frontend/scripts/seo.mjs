// Run after Vite. A real domain is optional locally, required before publishing.
import { readFileSync, writeFileSync } from 'node:fs';
const profile = JSON.parse(readFileSync(new URL('../src/data/portfolio.json', import.meta.url)));
const site = process.env.SITE_URL;
let head = '';
if (site) {
  const url = new URL(site);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an HTTPS origin, e.g. https://portfolio.example.com');
  }
  const origin = url.origin;
  head += `<link rel="canonical" href="${origin}/" /><meta property="og:url" content="${origin}/" />`;
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>`);
} else {
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  head += '<meta name="robots" content="noindex, nofollow" />';
}
const person = {
  '@context': 'https://schema.org', '@type': 'Person',
  name: profile.name, jobTitle: profile.role,
  ...(site ? { url: new URL(site).origin } : {}),
  sameAs: [profile.contact.linkedin, profile.contact.github].filter(Boolean),
  knowsAbout: ['Software quality assurance', 'Selenium', 'Python', 'Pytest', 'REST API testing'],
};
head += `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`;
const html = readFileSync('dist/index.html', 'utf8');
writeFileSync('dist/index.html', html.replace('</head>', `${head}</head>`));
