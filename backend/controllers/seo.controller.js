const { store } = require('../utils/store');
const asyncHandler = require('../utils/asyncHandler');

const SITE_URL = (process.env.SITE_URL || 'https://avipolypet.in').replace(/\/$/, '');

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry(path, lastmod, changefreq, priority) {
  const loc = `${SITE_URL}${path}`;
  return [
    '  <url>',
    `    <loc>${xmlEscape(loc)}</loc>`,
    lastmod ? `    <lastmod>${xmlEscape(lastmod)}</lastmod>` : null,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
}

const sitemap = asyncHandler(async (_req, res) => {
  const products = await store.readProducts();
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    urlEntry('/', today, 'daily', '1.0'),
    urlEntry('/products', today, 'daily', '0.9'),
    urlEntry('/about', today, 'monthly', '0.8'),
    urlEntry('/why-choose-us', today, 'monthly', '0.7'),
    urlEntry('/contact', today, 'monthly', '0.8'),
  ];

  const productPages = products
    .filter((product) => product.status === 'ACTIVE' && product.slug)
    .map((product) =>
      urlEntry(
        `/products/${product.slug}`,
        (product.updatedAt || today).slice(0, 10),
        'weekly',
        '0.8'
      )
    );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages,
    ...productPages,
    '</urlset>',
    '',
  ].join('\n');

  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

const robots = (_req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
};

module.exports = {
  sitemap,
  robots,
};
