// ============================================================================
// LIGHTWEIGHT PER-ROUTE SEO MANAGER
// Updates title, meta description, canonical URL, OG/Twitter tags, and optional
// BreadcrumbList JSON-LD without adding react-helmet or other dependencies.
// ============================================================================

import { site } from "../data/site.js"

function setMeta(attr, key, value) {
  if (!value) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", value)
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", "canonical")
    document.head.appendChild(el)
  }
  el.setAttribute("href", url)
}

function setBreadcrumbSchema(items) {
  const id = "breadcrumb-jsonld"
  const existing = document.getElementById(id)
  if (!items || items.length === 0) {
    if (existing) existing.remove()
    return
  }
  const script = existing || document.createElement("script")
  script.id = id
  script.type = "application/ld+json"
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  })
  if (!existing) document.head.appendChild(script)
}

export function applySeo({
  title,
  description,
  path = "/",
  type = "website",
  image = "/portrait.jpg",
  imageAlt = site.hero.portraitAlt,
  breadcrumbs = null,
}) {
  const canonicalUrl = `${site.domain}${path === "/" ? "/" : path.replace(/\/+$/, "")}`
  const absoluteImage = image.startsWith("http") ? image : `${site.domain}${image}`

  document.title = title
  setCanonical(canonicalUrl)
  setMeta("name", "description", description)

  setMeta("property", "og:type", type)
  setMeta("property", "og:url", canonicalUrl)
  setMeta("property", "og:title", title)
  setMeta("property", "og:description", description)
  setMeta("property", "og:image", absoluteImage)
  setMeta("property", "og:image:alt", imageAlt)

  setMeta("name", "twitter:title", title)
  setMeta("name", "twitter:description", description)
  setMeta("name", "twitter:image", absoluteImage)
  setMeta("name", "twitter:image:alt", imageAlt)

  setBreadcrumbSchema(breadcrumbs)
}
