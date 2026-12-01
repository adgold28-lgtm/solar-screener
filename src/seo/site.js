// Site identity and per-route metadata — the one place both live.
//
// Read by three things: the Vite plugin in vite.config.js (which writes a
// static <head> for every route, plus sitemap.xml and robots.txt, at build
// time), the usePageMeta hook (which keeps the same tags right during
// client-side navigation), and the About page and footer (author and links).
// Plain ESM with no imports so Node can load it from vite.config.js.

export const SITE_URL = 'https://solarscreener.net'
export const SITE_NAME = 'Solar Screener'

export const EXPERTMATCH_URL = 'https://expertmatch.fit'

export const AUTHOR = {
  name: 'Asher Goldstein',
  // The author's own site: the home of their bio, writing and photographs.
  website: 'https://asherdeangoldstein.com',
  // The full name the author's own site uses.
  fullName: 'Asher Dean Goldstein',
  // Served from /public.
  headshot: { jpg: '/asher-goldstein-headshot.jpg', webp: '/asher-goldstein-headshot-480.webp', size: 800 },
  // Same profile URLs as the author's own site (confirmed by the author 2026-12-01).
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/asherdeangoldstein/' },
    { label: 'Substack', href: 'https://asherdeangoldstein.substack.com/' },
    { label: 'X', href: 'https://x.com/asherdeangold' },
    { label: 'GitHub', href: 'https://github.com/adgold28-lgtm' },
  ],
}

// Every public route. `path` is also the sitemap entry and the canonical URL.
export const ROUTES = [
  {
    path: '/',
    title: 'Solar Screener by Asher Goldstein | Ground-Mount Solar Feasibility',
    description:
      'Asher Goldstein built Solar Screener, a free tool for screening ground-mount solar sites: project economics for developers and lease income estimates for landowners, from NREL data.',
    heading: 'Solar Screener by Asher Goldstein',
  },
  {
    path: '/about',
    title: 'About Asher Goldstein | Solar Screener',
    description:
      'About Asher Goldstein, who built Solar Screener and founded ExpertMatch. His work spans applied AI, consulting, and agricultural business and strategy.',
    heading: 'About Asher Goldstein',
    image: AUTHOR.headshot.jpg,
    imageAlt: 'Asher Goldstein, who built Solar Screener',
  },
  {
    path: '/developer',
    title: 'Solar Developer Model: IRR, NPV and LCOE | Solar Screener',
    description:
      'Model a ground-mount solar project over 25 years: IRR, NPV, LCOE, DSCR, ITC and MACRS depreciation, with production from NREL PVWatts v8 for your site.',
    heading: 'Solar project model for developers',
  },
  {
    path: '/owner',
    title: 'Solar Lease Estimate for Landowners | Solar Screener',
    description:
      'Estimate what a solar lease on your land could pay and whether the site is worth pursuing, using location-specific solar and grid data.',
    heading: 'Solar lease estimate for landowners',
  },
  {
    path: '/faq',
    title: 'FAQ: How the Solar Model Works | Solar Screener',
    description:
      'Where the solar production and utility rate data come from, how the ITC and MACRS depreciation are modeled, and what the lease estimates mean.',
    heading: 'Frequently asked questions',
  },
]

const HOME = ROUTES[0]

/** Metadata for a pathname; unknown paths render the home page, so they get its tags. */
export function routeMeta(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return ROUTES.find(r => r.path === clean) ?? HOME
}

export function canonicalUrl(path) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

// The same @id the author's own site gives its Person node, so a crawler merges
// what the three sites say into one entity.
const PERSON_ID = `${AUTHOR.website}/#person`

// schema.org Person. `url` is the author's own site; `sameAs` lists the
// profiles and the two About pages.
const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: AUTHOR.name,
  alternateName: AUTHOR.fullName,
  url: `${AUTHOR.website}/`,
  image: `${SITE_URL}${AUTHOR.headshot.jpg}`,
  sameAs: [...AUTHOR.links.map(l => l.href), canonicalUrl('/about'), `${EXPERTMATCH_URL}/about`],
}

/** JSON-LD for a route, or null. Only the home and About pages carry any. */
export function jsonLdFor(path) {
  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        personNode,
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: canonicalUrl('/'),
          author: { '@id': PERSON_ID },
        },
        {
          '@type': 'WebApplication',
          name: SITE_NAME,
          url: canonicalUrl('/'),
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          description: HOME.description,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          creator: { '@id': PERSON_ID },
        },
      ],
    }
  }
  if (path === '/about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          url: canonicalUrl('/about'),
          name: `About ${AUTHOR.name}`,
          mainEntity: { '@id': PERSON_ID },
        },
        personNode,
      ],
    }
  }
  return null
}
