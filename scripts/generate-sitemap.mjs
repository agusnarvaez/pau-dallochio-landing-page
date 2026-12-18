import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const SITE_URL = 'https://www.pauladallochio.com.ar'
const DIST_SITEMAP_PATH = resolve(
  'dist',
  'pau-dallochio-landing-page',
  'browser',
  'sitemap.xml',
)
// Lo escribe generate-properties.mjs justo antes (postbuild): el sitemap no vuelve a llamar a Tokko.
const PROPERTIES_PATH = resolve(
  'dist',
  'pau-dallochio-landing-page',
  'browser',
  'propiedades.json',
)

const STATIC_ROUTES = ['', 'como-trabajamos', 'vender', 'catalogo', 'contacto', 'privacidad']

function normalizeUrl(path) {
  if (!path) {
    return SITE_URL
  }

  return `${SITE_URL}/${path}`
}

function toXmlDate(date = new Date()) {
  return date.toISOString().split('T')[0]
}

function buildUrlEntry(url, lastmod, changefreq = 'weekly', priority = '0.7') {
  return [
    '  <url>',
    `    <loc>${url}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n')
}

async function fetchDynamicProductRoutes() {
  try {
    const properties = JSON.parse(await readFile(PROPERTIES_PATH, 'utf-8'))
    const ids = properties
      .map((item) => item?.id)
      .filter((id) => id !== null && id !== undefined)
      .map((id) => String(id))

    return [...new Set(ids)].map((id) => `catalogo/${id}`)
  } catch (error) {
    console.warn(
      `[sitemap] No se pudieron leer las propiedades: ${error.message}`,
    )
    return []
  }
}

async function generateSitemap() {
  const lastmod = toXmlDate()
  const dynamicRoutes = await fetchDynamicProductRoutes()
  const allRoutes = [...new Set([...STATIC_ROUTES, ...dynamicRoutes])]

  const entries = allRoutes.map((route) => {
    if (!route) {
      return buildUrlEntry(normalizeUrl(route), lastmod, 'weekly', '1.0')
    }

    if (route.startsWith('catalogo/')) {
      return buildUrlEntry(normalizeUrl(route), lastmod, 'daily', '0.9')
    }

    return buildUrlEntry(normalizeUrl(route), lastmod)
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')

  await mkdir(dirname(DIST_SITEMAP_PATH), { recursive: true })
  await writeFile(DIST_SITEMAP_PATH, xml, 'utf-8')

  console.log(
    `[sitemap] Generado en ${DIST_SITEMAP_PATH} con ${allRoutes.length} URLs (${dynamicRoutes.length} dinamicas).`,
  )
}

generateSitemap().catch((error) => {
  console.error(`[sitemap] Error al generar sitemap: ${error.message}`)
  process.exit(1)
})
