import { TestBed } from '@angular/core/testing'
import { CookieBannerComponent, CONSENT_KEY, cookiesOpen } from './cookie-banner.component'

type Win = Window & { dataLayer?: unknown[] }

describe('CookieBannerComponent', () => {
  let appended: HTMLScriptElement[]

  beforeEach(async () => {
    localStorage.removeItem(CONSENT_KEY)
    // como index.html: gtag sólo encola en dataLayer (GTM no está cargado)
    const w = window as Win & { gtag?: (...a: unknown[]) => void }
    w.dataLayer = []
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
    appended = []
    // no cargar scripts reales de Google en los tests (Angular sí agrega <style>)
    const real = document.head.appendChild.bind(document.head)
    spyOn(document.head, 'appendChild').and.callFake(<T extends Node>(n: T) => {
      if (n instanceof HTMLScriptElement) {
        appended.push(n)
        return n
      }
      return real(n)
    })
    await TestBed.configureTestingModule({
      imports: [CookieBannerComponent],
    }).compileComponents()
  })

  afterEach(() => localStorage.removeItem(CONSENT_KEY))

  function render() {
    const fixture = TestBed.createComponent(CookieBannerComponent)
    fixture.detectChanges()
    return fixture
  }

  function buttons(el: HTMLElement) {
    return Array.from(el.querySelectorAll('button')) as HTMLButtonElement[]
  }

  function consentUpdates() {
    return ((window as Win).dataLayer ?? []).filter(
      (a) => (a as IArguments)[0] === 'consent' && (a as IArguments)[1] === 'update',
    )
  }

  it('sin elección previa muestra el banner y no carga GTM', () => {
    const el = render().nativeElement as HTMLElement
    const [rechazar, aceptar] = buttons(el)
    expect(rechazar.textContent?.trim()).toBe('Rechazar')
    expect(aceptar.textContent?.trim()).toBe('Aceptar')
    // mismo tamaño: misma clase, sin estilos distintos
    expect(rechazar.className).toBe(aceptar.className)
    expect(appended.length).toBe(0)
  })

  it('Aceptar guarda la elección, concede el consentimiento y carga GTM', () => {
    const fixture = render()
    buttons(fixture.nativeElement)[1].click()
    fixture.detectChanges()
    expect(localStorage.getItem(CONSENT_KEY)).toBe('granted')
    const updates = consentUpdates()
    expect(updates.length).toBe(1)
    expect((updates[0] as IArguments)[2]).toEqual({
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    })
    const srcs = appended.map((s) => s.src)
    expect(srcs.some((s) => s.includes('googletagmanager.com/gtm.js?id=GTM-'))).toBeTrue()
    expect(srcs.length).toBe(1)
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull()
  })

  it('Rechazar guarda la elección y no carga nada', () => {
    const fixture = render()
    buttons(fixture.nativeElement)[0].click()
    fixture.detectChanges()
    expect(localStorage.getItem(CONSENT_KEY)).toBe('denied')
    expect(appended.length).toBe(0)
    expect(consentUpdates().length).toBe(0)
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull()
  })

  it('con elección aceptada no muestra el banner y carga GTM al iniciar', () => {
    localStorage.setItem(CONSENT_KEY, 'granted')
    const el = render().nativeElement as HTMLElement
    expect(el.querySelector('[role="dialog"]')).toBeNull()
    expect(appended.length).toBe(1)
  })

  it('con elección rechazada no muestra el banner ni carga GTM', () => {
    localStorage.setItem(CONSENT_KEY, 'denied')
    const el = render().nativeElement as HTMLElement
    expect(el.querySelector('[role="dialog"]')).toBeNull()
    expect(appended.length).toBe(0)
  })

  it('el link "Cookies" del pie vuelve a abrir el banner para cambiar la elección', () => {
    localStorage.setItem(CONSENT_KEY, 'denied')
    const fixture = render()
    cookiesOpen.set(true)
    fixture.detectChanges()
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull()
  })

  it('Rechazar después de haber aceptado revoca el consentimiento', () => {
    localStorage.setItem(CONSENT_KEY, 'granted')
    const fixture = render()
    cookiesOpen.set(true)
    fixture.detectChanges()
    buttons(fixture.nativeElement)[0].click()
    const updates = consentUpdates()
    expect((updates[updates.length - 1] as IArguments)[2]).toEqual(
      jasmine.objectContaining({ ad_storage: 'denied', analytics_storage: 'denied' }),
    )
    expect(localStorage.getItem(CONSENT_KEY)).toBe('denied')
  })

  it('no carga los scripts dos veces si se acepta de nuevo', () => {
    localStorage.setItem(CONSENT_KEY, 'granted')
    const fixture = render()
    cookiesOpen.set(true)
    fixture.detectChanges()
    buttons(fixture.nativeElement)[1].click()
    expect(appended.length).toBe(1)
  })
})
