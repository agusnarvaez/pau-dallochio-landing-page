import { TokkoProduct } from '../../models/product'
import { buildSanityQuery, filterTokko } from './filter-query.builder'
import { Filters } from './filters.service'

describe('filter-query.builder', () => {
  it('should build sanity query with operation type and type filters', () => {
    const filters: Filters = {
      operation_type: 'Venta',
      type: 'Casa',
    }

    const query = buildSanityQuery(filters)

    expect(query).toContain('*[_type == "property"')
    expect(query).toContain('operation_type->title == "Venta"')
    expect(query).toContain('type == "Casa"')
  })

  const tokko = (
    id: string,
    typeId: number,
    operationId: number,
    price: number,
    rooms: number,
  ): TokkoProduct =>
    ({
      id,
      type: { id: typeId, name: '' },
      location: { name: id },
      operations: [
        {
          operation_id: operationId,
          operation_type: '',
          prices: [{ price, currency: 'USD' }],
        },
      ],
      room_amount: rooms,
    }) as unknown as TokkoProduct

  const products = [
    tokko('casa-venta', 3, 1, 150000, 3),
    tokko('depto-venta', 2, 1, 90000, 2),
    tokko('depto-alquiler', 2, 2, 500000, 3),
    tokko('ph-temporario', 13, 3, 800000, 3),
  ]
  const ids = (filters: Filters) =>
    filterTokko(products, filters).map((p) => p.id)

  it('should keep every tokko property, in order, without filters', () => {
    expect(ids({})).toEqual([
      'casa-venta',
      'depto-venta',
      'depto-alquiler',
      'ph-temporario',
    ])
  })

  it('should filter tokko properties by operation, type, rooms and price', () => {
    expect(ids({ operation_type: 'Venta' })).toEqual([
      'casa-venta',
      'depto-venta',
    ])
    expect(ids({ operation_type: 'Alquiler' })).toEqual([
      'depto-alquiler',
      'ph-temporario',
    ])
    expect(ids({ type: 'Departamento' })).toEqual([
      'depto-venta',
      'depto-alquiler',
    ])
    expect(ids({ rooms: 3, type: 'PH' })).toEqual(['ph-temporario'])
    expect(ids({ minPrice: 100000, maxPrice: 600000 })).toEqual([
      'casa-venta',
      'depto-alquiler',
    ])
  })

  it('should sort tokko properties by price and location', () => {
    expect(ids({ order_by: 'price', order: 'DESC' })).toEqual([
      'ph-temporario',
      'depto-alquiler',
      'casa-venta',
      'depto-venta',
    ])
    expect(ids({ order_by: 'location' })).toEqual([
      'casa-venta',
      'depto-alquiler',
      'depto-venta',
      'ph-temporario',
    ])
  })
})
