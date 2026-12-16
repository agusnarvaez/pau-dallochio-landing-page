import { TestBed } from '@angular/core/testing'
import { NgForm } from '@angular/forms'
import { Router } from '@angular/router'
import { of, throwError } from 'rxjs'

import { SellFormComponent } from './sell-form.component'
import { EmailService } from '../../../services/email/email.service'
import { ToastService } from '../../../services/toast/toast.service'

describe('SellFormComponent', () => {
  let component: SellFormComponent
  let emailService: jasmine.SpyObj<EmailService>
  let toastService: jasmine.SpyObj<ToastService>
  let router: jasmine.SpyObj<Router>
  const validForm = { invalid: false } as NgForm
  const w = window as unknown as { dataLayer: object[] }

  beforeEach(() => {
    emailService = jasmine.createSpyObj<EmailService>('EmailService', ['sendEmail'])
    toastService = jasmine.createSpyObj<ToastService>('ToastService', ['show'])
    router = jasmine.createSpyObj<Router>('Router', ['navigate'])
    TestBed.configureTestingModule({
      imports: [SellFormComponent],
      providers: [
        { provide: EmailService, useValue: emailService },
        { provide: ToastService, useValue: toastService },
        { provide: Router, useValue: router },
      ],
    })
    component = TestBed.createComponent(SellFormComponent).componentInstance
    Object.assign(component, {
      fullName: 'Ana',
      phone: '11 1234 5678',
      neighborhood: 'Devoto',
      propertyType: 'Casa',
      alsoBuying: 'Sí',
    })
    w.dataLayer = []
  })

  it('manda los datos, registra la conversión y va a la página de gracias', () => {
    emailService.sendEmail.and.returnValue(of({}))

    component.onSubmit(validForm)

    const mail = emailService.sendEmail.calls.mostRecent().args[0]
    expect(mail.name).toBe('Ana')
    expect(mail.fields).toContain({ label: 'Barrio', value: 'Devoto' })
    expect(w.dataLayer).toContain(jasmine.objectContaining({ event: 'form_submit', form_name: 'vender' }))
    expect(router.navigate).toHaveBeenCalledWith(['/vender/gracias'])
  })

  it('si falla el envío avisa y no cuenta conversión', () => {
    emailService.sendEmail.and.returnValue(throwError(() => new Error('x')))

    component.onSubmit(validForm)

    expect(toastService.show).toHaveBeenCalled()
    expect(w.dataLayer.length).toBe(0)
    expect(router.navigate).not.toHaveBeenCalled()
    expect(component.isSubmitting).toBeFalse()
  })

  it('no manda nada si el formulario es inválido', () => {
    component.onSubmit({ invalid: true } as NgForm)

    expect(emailService.sendEmail).not.toHaveBeenCalled()
  })
})
