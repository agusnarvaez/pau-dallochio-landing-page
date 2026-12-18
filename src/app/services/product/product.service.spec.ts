import { TestBed } from '@angular/core/testing'
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing'

import { ProductService } from './product.service'
import { FiltersService } from '../filters/filters.service'
import { TokkoProduct, SanityProduct } from '../../models/product'
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from '@angular/common/http'

describe('ProductsService', () => {
  const JSON_URL = '/propiedades.json'
  let service: ProductService
  let httpMock: HttpTestingController
  let filtersServiceSpy: jasmine.SpyObj<FiltersService>

  const tokkoProductMock: TokkoProduct = {
    id: '123',
    type: { id: 2, name: 'Departamento' },
    address: 'Av Siempreviva 123',
    operations: [
      {
        operation_id: 1,
        prices: [{ price: 100000, currency: 'USD' }],
        operation_type: 'Venta',
      },
    ],
    total_surface: 90,
    roofed_surface: 80,
    surface: 90,
    semiroofed_surface: 5,
    unroofed_surface: 5,
    room_amount: 3,
    bathroom_amount: 2,
    photos: [{ image: 'https://img.com/1.jpg' }],
    geo_lat: -34.6,
    geo_long: -58.4,
    location: { name: 'CABA' },
    parking_lot_amount: 1,
    publication_title: 'Depto en venta',
    description_only: 'Descripcion corta',
    description: 'Descripcion PDF',
    videos: [{ url: 'https://video.com/1' }],
    expenses: 20000,
  }

  const sanityProductMock: SanityProduct = {
    _id: 'abcdefghijklmnop',
    area: 70,
    bathRooms: 1,
    body: [{ children: [{ text: 'Descripcion sanity' }] }],
    city: 'CABA',
    cover: { asset: { path: '/cover.jpg', url: 'https://img.com/cover.jpg' } },
    coveredArea: 65,
    currency: { title: 'USD' },
    garage: 1,
    geo_lat: -34.6,
    geo_long: -58.4,
    images: [{ asset: { path: '/1.jpg', url: 'https://img.com/1.jpg' } }],
    operation_type: { title: 'Venta' },
    price: 120000,
    rooms: 2,
    street: 'Av Sanity 456',
    title: 'PH en venta',
    type: { title: 'PH' },
  }

  beforeEach(() => {
    filtersServiceSpy = jasmine.createSpyObj<FiltersService>('FiltersService', [
      'getSanityQuery',
      'get',
    ])
    filtersServiceSpy.getSanityQuery.and.returnValue('*[_type == "property"]')
    filtersServiceSpy.get.and.returnValue({})

    TestBed.configureTestingModule({
      imports: [],
      providers: [
        { provide: FiltersService, useValue: filtersServiceSpy },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    })

    service = TestBed.inject(ProductService)
    httpMock = TestBed.inject(HttpTestingController)
  })

  afterEach(() => {
    httpMock.verify()
  })

  it('should be created', () => {
    expect(service).toBeTruthy()
  })

  it('should cache getAll requests for the same filters', () => {
    const responses: number[] = []

    service.getAll().subscribe(() => responses.push(1))
    service.getAll().subscribe(() => responses.push(1))

    const requests = httpMock.match((req) => req.url === JSON_URL)
    expect(requests.length).toBe(1)

    requests[0].flush([tokkoProductMock])
    expect(responses.length).toBe(2)

    const stats = service.getCacheStats()
    expect(stats.listMisses).toBe(1)
    expect(stats.listHits).toBe(1)
  })

  it('should filter the build JSON again, without a new request, when filters change', () => {
    filtersServiceSpy.get.and.returnValues(
      { operation_type: 'Venta' },
      { operation_type: 'Alquiler' },
    )
    const results: number[] = []

    service.getAll().subscribe((products) => results.push(products.length))
    httpMock.expectOne((req) => req.url === JSON_URL).flush([tokkoProductMock])

    service.getAll().subscribe((products) => results.push(products.length))
    httpMock.expectNone((req) => req.url === JSON_URL)

    expect(results).toEqual([1, 0])
    expect(service.getCacheStats().listMisses).toBe(2)
  })

  it('should never call the Tokko API from the browser', () => {
    service.getAll().subscribe()
    service.getById('123').subscribe()
    httpMock.expectOne((req) => req.url === JSON_URL).flush([tokkoProductMock])
    httpMock.expectNone((req) => req.url.includes('tokkobroker.com'))
  })

  it('should fail getById when the property is not in the JSON', () => {
    const errors: Error[] = []
    service.getById('999').subscribe({ error: (error) => errors.push(error) })
    httpMock.expectOne((req) => req.url === JSON_URL).flush([tokkoProductMock])

    expect(errors[0].message).toBe('No encontramos la propiedad')
  })

  it('should fetch short ids from Tokko and long ids from Sanity', () => {
    service.getById('123').subscribe((product) => {
      expect(product.id).toBe('123')
    })
    const tokkoRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    tokkoRequest.flush([tokkoProductMock])

    const sanityId = 'abcdefghijklmnop'
    service.getById(sanityId).subscribe((product) => {
      expect(product.id).toBe(sanityId)
    })
    const sanityRequest = httpMock.expectOne(
      (req) =>
        req.url.includes('.api.sanity.io') &&
        req.url.includes('data/query/production') &&
        req.url.includes(`_id=="${sanityId}"`),
    )
    sanityRequest.flush({ result: [sanityProductMock] })
  })

  it('should invalidate by id cache and force a new request', () => {
    service.getById('123').subscribe()
    const firstRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    expect(firstRequest.request.method).toBe('GET')
    firstRequest.flush([tokkoProductMock])

    service.getById('123').subscribe()
    httpMock.expectNone((req) => req.url === JSON_URL)

    service.invalidateByIdCache('123')

    service.getById('123').subscribe()
    httpMock.expectNone((req) => req.url === JSON_URL)

    const stats = service.getCacheStats()
    expect(stats.byIdMisses).toBe(2)
    expect(stats.byIdHits).toBe(1)
  })

  it('should reset cache stats counters', () => {
    service.getAll().subscribe()
    const request = httpMock.expectOne((req) => req.url === JSON_URL)
    request.flush([tokkoProductMock])

    const statsBeforeReset = service.getCacheStats()
    expect(statsBeforeReset.listMisses).toBeGreaterThan(0)

    service.resetCacheStats()
    const statsAfterReset = service.getCacheStats()

    expect(statsAfterReset).toEqual({
      listHits: 0,
      listMisses: 0,
      byIdHits: 0,
      byIdMisses: 0,
    })
  })

  it('should evict list cache entry on getAll error and retry network request', () => {
    const errors: Error[] = []

    service.getAll().subscribe({
      error: (error) => errors.push(error),
    })

    const firstRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    firstRequest.flush(
      { message: 'Boom' },
      { status: 500, statusText: 'Server Error' },
    )

    service.getAll().subscribe({
      error: (error) => errors.push(error),
    })

    const secondRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    secondRequest.flush([tokkoProductMock])

    expect(errors.length).toBe(1)
    expect(errors[0].message).toContain('Http failure response')

    const stats = service.getCacheStats()
    expect(stats.listMisses).toBe(2)
  })

  it('should evict by id cache entry on error and request again', () => {
    const errors: Error[] = []

    service.getById('123').subscribe({
      error: (error) => errors.push(error),
    })

    const firstRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    firstRequest.flush(
      { message: 'Boom' },
      { status: 500, statusText: 'Server Error' },
    )

    service.getById('123').subscribe()
    const secondRequest = httpMock.expectOne((req) => req.url === JSON_URL)
    secondRequest.flush([tokkoProductMock])

    expect(errors.length).toBe(1)
    expect(errors[0].message).toContain('Http failure response')

    const stats = service.getCacheStats()
    expect(stats.byIdMisses).toBe(2)
  })
})
