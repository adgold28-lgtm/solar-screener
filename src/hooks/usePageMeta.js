import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { routeMeta, canonicalUrl } from '../seo/site'

function setAttr(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Keeps <title>, the meta description, the canonical link and the Open Graph
// tags in step with the route during client-side navigation. A fresh page load
// already has the right tags: the build writes a static <head> per route
// (vite.config.js), so this only matters after an in-app link click.
export default function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = routeMeta(pathname)
    const url = canonicalUrl(meta.path)
    document.title = meta.title
    setAttr('meta[name="description"]', 'content', meta.description)
    setAttr('link[rel="canonical"]', 'href', url)
    setAttr('meta[property="og:title"]', 'content', meta.title)
    setAttr('meta[property="og:description"]', 'content', meta.description)
    setAttr('meta[property="og:url"]', 'content', url)
  }, [pathname])
}
