import { ComponentFixture, TestBed } from '@angular/core/testing'

import { HomeServicesComponent } from './home-services.component'

describe('HomeServicesComponent', () => {
  let component: HomeServicesComponent
  let fixture: ComponentFixture<HomeServicesComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeServicesComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(HomeServicesComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('lista sucesiones y gestoría de informes en CABA', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? ''
    expect(text).toContain('Sucesiones')
    expect(text).toContain('Gestoría de informes en CABA')
  })
})
