import { TokkoProduct } from '../../models/product'
import { Filters } from './filters.service'

const SANITY_QUERY_PROJECTION = `{
      ...,
      operation_type->{
          title
      },
      currency->{
          title
      },
      type->{
          title
      },
      images[]{
          asset->{
              path, url
          }
      },
      cover{
          asset->{
              path, url
          }
      }
    }`

export const buildSanityQuery = (filters: Filters): string => {
  const baseQuery = '*[_type == "property"'
  const filterQuery = Object.keys(filters)
    .map((key) => {
      const value = filters[key]
      if (typeof value === 'boolean' && value) {
        return ` && ${key} == true`
      }

      if (typeof value === 'string') {
        if (value === 'Venta' || value === 'Alquiler') {
          return ` && operation_type->title == "${value}"`
        }

        return ` && ${key} == "${value}"`
      }

      return ''
    })
    .join('')

  return `${baseQuery}${filterQuery}]${SANITY_QUERY_PROJECTION}`
}

// Ids de Tokko: operación 1 venta, 2 alquiler, 3 alquiler temporario; tipo 2 depto, 3 casa, 13 PH.
const OPERATION_IDS: Record<string, number[]> = { Venta: [1], Alquiler: [2, 3] }
const TYPE_IDS: Record<string, number> = { Departamento: 2, Casa: 3, PH: 13 }

type SortValue = string | number | boolean | null | undefined
const SORT_VALUE: Record<string, (p: TokkoProduct) => SortValue> = {
  price: (p) => p.operations[0]?.prices[0]?.price,
  location: (p) => p.location?.name,
  is_stared_on_web: (p) => p.is_starred_on_web, // así viene del <select> del filtro
}

const compare = (a: SortValue, b: SortValue): number => {
  if (a === b) return 0
  if (a === undefined || a === null) return 1
  if (b === undefined || b === null) return -1
  if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b)
  return Number(a) - Number(b)
}

// Filtra y ordena en el navegador lo mismo que antes pedía la búsqueda de Tokko (las propiedades vienen de
// propiedades.json, que arma el build). ponytail: todo en memoria, alcanza para cientos de propiedades.
export const filterTokko = (
  products: TokkoProduct[],
  filters: Filters,
): TokkoProduct[] => {
  const operationIds = filters.operation_type
    ? OPERATION_IDS[filters.operation_type]
    : undefined
  const typeId = filters.type ? TYPE_IDS[filters.type] : undefined
  const min = Number(filters.minPrice) || 0
  const max = Number(filters.maxPrice) || Infinity
  const byPrice = min > 0 || max < Infinity

  const list = products.filter(
    (p) =>
      (!typeId || p.type.id === typeId) &&
      (!(typeof filters.rooms === 'number' && filters.rooms > 0) ||
        p.room_amount === filters.rooms) &&
      p.operations.some(
        (op) =>
          (!operationIds || operationIds.includes(op.operation_id)) &&
          (!byPrice ||
            op.prices.some((pr) => pr.price >= min && pr.price <= max)),
      ),
  )

  const orderBy = filters.order_by
  if (!orderBy) return list
  const value =
    SORT_VALUE[orderBy] ??
    ((p: TokkoProduct) => (p as unknown as Record<string, SortValue>)[orderBy])
  const direction = filters.order === 'DESC' ? -1 : 1
  return [...list].sort((a, b) => compare(value(a), value(b)) * direction)
}
