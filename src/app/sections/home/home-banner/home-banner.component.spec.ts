import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Router } from '@angular/router'
import { FiltersService } from '../../../services/filters/filters.service'
import { ScrollService } from '../../../services/scroll/scroll.service'

import { HomeBannerComponent } from './home-banner.component'

describe('HomeBannerComponent', () => {
  let component: HomeBannerComponent
  let fixture: ComponentFixture<HomeBannerComponent>
  let routerStub: jasmine.SpyObj<Router>
  let scrollServiceSpy: jasmine.SpyObj<ScrollService>

  beforeEach(async () => {
    routerStub = jasmine.createSpyObj<Router>('Router', ['navigate'])
    scrollServiceSpy = jasmine.createSpyObj<ScrollService>('ScrollService', [
      'scrollToTopAfterNextNavigation',
    ])

    await TestBed.configureTestingModule({
      imports: [HomeBannerComponent],
      providers: [
        { provide: Router, useValue: routerStub },
        { provide: ScrollService, useValue: scrollServiceSpy },
      ],
    }).compileComponents()

    TestBed.overrideComponent(HomeBannerComponent, {
      set: { template: '' },
    })

    fixture = TestBed.createComponent(HomeBannerComponent)
    component = fixture.componentInstance
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should navigate to catalog and request scroll reset', () => {
    component.searchProducts('Venta')

    expect(
      scrollServiceSpy.scrollToTopAfterNextNavigation,
    ).toHaveBeenCalledWith(routerStub)
    expect(routerStub.navigate).toHaveBeenCalledWith(['/catalogo'])
  })

  it('repetir la búsqueda desde el inicio no apaga el filtro', () => {
    const filters = TestBed.inject(FiltersService)

    component.searchProducts('Venta')
    component.searchProducts('Venta')
    expect(filters.get().operation_type).toBe('Venta')

    component.searchProducts('Alquiler')
    expect(filters.get().operation_type).toBe('Alquiler')
  })
})
