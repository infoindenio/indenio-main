import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { seoPages, legacyRedirects, SITE, DEFAULT_IMAGE, organizationSchema, articleSchema } from './src/data/seo.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ld = (obj, id) => `<script type="application/ld+json"${id ? ` id="${id}"` : ''}>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
const urlFor = (p) => `${SITE}${p === '/' ? '/' : p}`

// The SEO block for one page: title, description, canonical and social tags
function seoBlock(p, seo, robots = 'index, follow') {
  const url = urlFor(p)
  const img = seo.image || DEFAULT_IMAGE
  return `<!--seo-->
    <title>${esc(seo.title)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="${robots}" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="${seo.type || 'website'}" />
    <meta property="og:image" content="${img}" />
    <meta name="twitter:title" content="${esc(seo.title)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${img}" />
    <!--/seo-->`
}

const replaceSeo = (html, block) => html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, block)

// After the build: one HTML file per page (so refreshing any URL works on
// Hostinger and Google sees the right title/description), plus sitemap.xml
// and robots.txt.
const seoPagesPlugin = () => ({
  name: 'indenio-seo-pages',
  transformIndexHtml(html) {
    return html.replace('<!--ld-org-->', ld(organizationSchema))
  },
  closeBundle() {
    const dist = path.resolve('dist')
    const indexFile = path.join(dist, 'index.html')
    if (!fs.existsSync(indexFile)) return
    const base = fs.readFileSync(indexFile, 'utf8')
    const write = (route, html) => {
      const dir = route === '/' ? dist : path.join(dist, route.slice(1))
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, 'index.html'), html)
    }

    for (const [route, seo] of Object.entries(seoPages)) {
      let html = replaceSeo(base, seoBlock(route, seo))
      if (seo.post) html = html.replace('</head>', `    ${ld(articleSchema(seo.post), 'ld-page')}\n  </head>`)
      write(route, html)
    }
    // Old template URLs: noindex, canonical to the page they redirect to
    for (const [from, to] of Object.entries(legacyRedirects)) {
      write(from, replaceSeo(base, seoBlock(to, seoPages[to], 'noindex, follow')))
    }
    // 404 page for unknown URLs
    fs.writeFileSync(path.join(dist, '404.html'), base.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />'))

    const today = new Date().toISOString().slice(0, 10)
    const urls = Object.entries(seoPages).map(([route, seo]) => `  <url>
    <loc>${urlFor(route)}</loc>
    <lastmod>${seo.post ? seo.post.updated || seo.post.date : today}</lastmod>
    <priority>${(seo.priority ?? 0.5).toFixed(1)}</priority>
  </url>`)
    fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)
    fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`)
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPagesPlugin()],
})
