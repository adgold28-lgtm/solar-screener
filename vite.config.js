import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'
import {
  SITE_URL, SITE_NAME, AUTHOR, EXPERTMATCH_URL, ROUTES, canonicalUrl, jsonLdFor,
} from './src/seo/site.js'

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The <head> block for one route: title, description, canonical, Open Graph
// and (home and About only) JSON-LD.
function headFor(route) {
  const url = canonicalUrl(route.path)
  const jsonLd = jsonLdFor(route.path)
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="author" content="${esc(AUTHOR.name)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.path === '/about' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
    route.image ? `<meta property="og:image" content="${SITE_URL}${route.image}" />` : null,
    route.image ? `<meta property="og:image:width" content="${AUTHOR.headshot.size}" />` : null,
    route.image ? `<meta property="og:image:height" content="${AUTHOR.headshot.size}" />` : null,
    route.image ? `<meta property="og:image:alt" content="${esc(route.imageAlt)}" />` : null,
    jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
      : null,
  ].filter(Boolean).join('\n    ')
}

// What a visitor or crawler without JavaScript gets instead of an empty page:
// the page's heading and summary, and links to every page and profile.
function noscriptFor(route) {
  const pages = ROUTES.map(r => `<a href="${r.path}">${esc(r.path === '/' ? 'Home' : r.heading)}</a>`)
  const profiles = AUTHOR.links.map(l => `<a href="${l.href}" rel="me">${esc(AUTHOR.name)} on ${l.label}</a>`)
  return [
    '<noscript>',
    `  <h1>${esc(route.heading)}</h1>`,
    `  <p>${esc(route.description)}</p>`,
    `  <p>${pages.join(' | ')}</p>`,
    `  <p><a href="${AUTHOR.website}" rel="me">${esc(AUTHOR.name)}'s website</a> | ${profiles.join(' | ')} | <a href="${EXPERTMATCH_URL}">ExpertMatch</a></p>`,
    '  <p>Solar Screener needs JavaScript to run the models.</p>',
    '</noscript>',
  ].join('\n    ')
}

const HEAD_SLOT = '<!--seo:head-->'
const NOSCRIPT_SLOT = '<!--seo:noscript-->'

const fill = (template, route) =>
  template.replace(HEAD_SLOT, headFor(route)).replace(NOSCRIPT_SLOT, noscriptFor(route))

// One HTML file per route with that route's own <head>, so a crawler reading
// /about gets the About title, description and canonical without running any
// JavaScript. Also writes sitemap.xml and robots.txt from the same route list.
// In dev, every URL is served the home tags and usePageMeta corrects them.
function seo() {
  let template = ''
  let outDir = 'dist'
  return {
    name: 'solar-screener-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        template = html
        return fill(html, ROUTES[0])
      },
    },
    closeBundle() {
      if (!template || !fs.existsSync(outDir)) return
      for (const route of ROUTES.slice(1)) {
        const dir = path.join(outDir, route.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), fill(template, route))
      }
      // Image sitemap extension: a route's photograph is listed under its page.
      const urls = ROUTES.map(r => {
        const image = r.image
          ? `<image:image><image:loc>${SITE_URL}${r.image}</image:loc></image:image>`
          : ''
        return `  <url><loc>${canonicalUrl(r.path)}</loc>${image}</url>`
      }).join('\n')
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`,
      )
      fs.writeFileSync(
        path.join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), seo()],
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    server: {
      proxy: {
        '/api/pvwatts': {
          target: 'https://developer.nrel.gov',
          changeOrigin: true,
          rewrite: (p) => {
            const qs = p.replace('/api/pvwatts?', '')
            return `/api/pvwatts/v8.json?api_key=${env.NREL_API_KEY}&${qs}`
          },
        },
        '/api/utility-rates': {
          target: 'https://developer.nrel.gov',
          changeOrigin: true,
          rewrite: (p) => {
            const qs = p.replace('/api/utility-rates?', '')
            return `/api/utility_rates/v3.json?api_key=${env.NREL_API_KEY}&${qs}`
          },
        },
      },
    },
  }
})
