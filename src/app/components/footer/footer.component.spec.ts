import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Router } from '@angular/router'
import { FiltersService } from '../../services/filters/filters.service'
import { ScrollService } from '../../services/scroll/scroll.service'

import { FooterComponent } from './footer.component'
import { cookiesOpen } from '../cookie-banner/cookie-banner.component'

describe('FooterComponent', () => {
  let component: FooterComponent
  let fixture: ComponentFixture<FooterComponent>
  let scrollServiceSpy: jasmine.SpyObj<ScrollService>
  let routerStub: Router

  beforeEach(async () => {
    scrollServiceSpy = jasmine.createSpyObj<ScrollService>('ScrollService', [
      'scrollToTopAfterNextNavigation',
    ])
    routerStub = {
      navigate: jasmine.createSpy('navigate'),
      events: { pipe: () => ({ subscribe: () => undefined }) },
    } as unknown as Router

    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [
        { provide: Router, useValue: routerStub },
        { provide: ScrollService, useValue: scrollServiceSpy },
      ],
    }).compileComponents()

    TestBed.overrideComponent(FooterComponent, {
      set: { template: '' },
    })

    fixture = TestBed.createComponent(FooterComponent)
    component = fixture.componentInstance
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should delegate goToTopAfterNavigation to ScrollService', () => {
    component.goToTopAfterNavigation()

    expect(
      scrollServiceSpy.scrollToTopAfterNextNavigation,
    ).toHaveBeenCalledWith(routerStub)
  })

  it('Comprar y Alquilar abren el catálogo con su filtro', () => {
    const filters = TestBed.inject(FiltersService)

    component.goToCatalog('Venta')
    expect(filters.get().operation_type).toBe('Venta')

    component.goToCatalog('Alquiler')
    expect(filters.get().operation_type).toBe('Alquiler')
  })

  it('openCookies reabre el banner de cookies', () => {
    cookiesOpen.set(false)
    component.openCookies()
    expect(cookiesOpen()).toBeTrue()
    cookiesOpen.set(false)
  })
})
