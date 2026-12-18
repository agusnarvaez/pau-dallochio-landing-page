// Baja las propiedades de Tokko en el build y las publica en dist/.../propiedades.json: la clave de Tokko queda en el
// BUILD_ENV de CI y nunca llega al navegador (también da acceso a los contactos de la inmobiliaria).
// Sólo se publican los campos que muestra el sitio: el objeto de Tokko trae datos internos (productor, dirección real).
// Al final revisa que ningún archivo de dist/ tenga la clave: si aparece, el build falla.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const DIST = join('dist', 'pau-dallochio-landing-page', 'browser')
const OUT = join(DIST, 'propiedades.json')
const key = process.env.TOKKOBROKER_KEY
const strict = !!process.env.REQUIRE_BUILD_ENV // deploy: sin clave o sin respuesta de Tokko no se publica

const QUERY = {
  current_localization_id: 0,
  current_localization_type: 'country',
  price_from: 0,
  price_to: 999999999,
  operation_types: [1, 2, 3],
  property_types: Array.from({ length: 25 }, (_, i) => i + 1),
  currency: 'ANY',
  filters: [],
}

const pick = (p) => ({
  id: p.id,
  type: { id: p.type?.id, name: p.type?.name },
  address: p.address,
  location: { name: p.location?.name },
  operations: (p.operations ?? []).map((op) => ({
    operation_id: op.operation_id,
    operation_type: op.operation_type,
    prices: (op.prices ?? []).map(({ price, currency }) => ({
      price,
      currency,
    })),
  })),
  total_surface: p.total_surface,
  roofed_surface: p.roofed_surface,
  surface: p.surface,
  semiroofed_surface: p.semiroofed_surface,
  unroofed_surface: p.unroofed_surface,
  room_amount: p.room_amount,
  bathroom_amount: p.bathroom_amount,
  parking_lot_amount: p.parking_lot_amount,
  photos: (p.photos ?? []).map(({ image }) => ({ image })),
  videos: (p.videos ?? []).map(({ url }) => ({ url })),
  geo_lat: p.geo_lat,
  geo_long: p.geo_long,
  publication_title: p.publication_title,
  description_only: p.description_only,
  description: p.description,
  expenses: p.expenses,
  created_at: p.created_at,
  age: p.age,
  is_starred_on_web: p.is_starred_on_web,
})

async function fetchProperties() {
  const params = new URLSearchParams({
    limit: '500',
    lang: 'es_ar',
    key,
    data: JSON.stringify(QUERY),
    order_by: '',
    order: '',
  })
  const res = await fetch(
    `https://www.tokkobroker.com/api/v1/property/search?${params}`,
  )
  if (!res.ok) throw new Error(`Tokko respondió ${res.status}`)
  const data = await res.json()
  // ponytail: una sola página de 500; paginar con meta.next si Pau llega a tener más.
  if (data?.meta?.next)
    throw new Error('Tokko devolvió más de una página: falta paginar')
  return (data?.objects ?? []).map(pick)
}

async function filesIn(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((e) => e.isFile())
    .map((e) => join(e.parentPath, e.name))
}

let properties = []
if (!key) {
  if (strict) {
    console.error('[propiedades] Falta TOKKOBROKER_KEY en BUILD_ENV')
    process.exit(1)
  }
  console.warn(
    '[propiedades] Sin TOKKOBROKER_KEY: se publica un catálogo vacío',
  )
} else {
  try {
    properties = await fetchProperties()
  } catch (error) {
    console.error(
      `[propiedades] No se pudieron bajar de Tokko: ${error.message}`,
    )
    if (strict) process.exit(1)
  }
}

await mkdir(DIST, { recursive: true })
await writeFile(OUT, JSON.stringify(properties))
console.log(`[propiedades] ${OUT} con ${properties.length} propiedades`)

if (key) {
  for (const file of await filesIn(DIST)) {
    if ((await readFile(file)).includes(key)) {
      console.error(
        `[propiedades] La clave de Tokko quedó en ${file}: el build no se publica`,
      )
      process.exit(1)
    }
  }
}
