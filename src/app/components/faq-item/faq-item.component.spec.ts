import { ComponentFixture, TestBed } from '@angular/core/testing'

import { FaqItemComponent } from './faq-item.component'

describe('FaqItemComponent', () => {
  let component: FaqItemComponent
  let fixture: ComponentFixture<FaqItemComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqItemComponent]
    })
    .compileComponents()

    fixture = TestBed.createComponent(FaqItemComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('la respuesta arranca cerrada y se abre desde la pregunta', () => {
    const details: HTMLDetailsElement =
      fixture.nativeElement.querySelector('details')
    expect(details.open).toBeFalse()

    details.querySelector('summary')?.click()
    expect(details.open).toBeTrue()
  })
})
