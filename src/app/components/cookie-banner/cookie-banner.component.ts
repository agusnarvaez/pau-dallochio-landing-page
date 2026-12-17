import { ChangeDetectionStrategy, Component, signal } from '@angular/core'

export const CONSENT_KEY = 'pd-cookies'
const GTM_ID = 'GTM-K4TMVXJW'

type Choice = 'granted' | 'denied'
type Gtag = (...args: unknown[]) => void

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

// Lo abre también el link "Cookies" del pie, para cambiar la elección.
export const cookiesOpen = signal(readChoice() === null)

/**
 * Banner de cookies (estándar Bapps, docs/estandar/legal.md de bapps-console): GTM (Google Ads) se carga sólo si se
 * acepta. index.html define gtag con todo denegado por defecto (Consent Mode v2) y no carga GTM.
 */
@Component({
  selector: 'app-cookie-banner',
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookieBannerComponent {
  open = cookiesOpen
  private loaded = false

  constructor() {
    cookiesOpen.set(readChoice() === null)
    if (readChoice() === 'granted') this.load()
  }

  choose(choice: Choice): void {
    try {
      localStorage.setItem(CONSENT_KEY, choice)
    } catch {
      // sin storage (modo privado estricto): la elección vale sólo para esta visita
    }
    cookiesOpen.set(false)
    if (choice === 'granted') this.load()
    else if (this.loaded) this.consent('denied')
  }

  private consent(state: Choice): void {
    const gtag = (window as { gtag?: Gtag }).gtag
    gtag?.('consent', 'update', {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    })
  }

  private load(): void {
    this.consent('granted')
    if (this.loaded) return
    this.loaded = true
    const w = window as unknown as { dataLayer?: object[] }
    ;(w.dataLayer ??= []).push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const gtm = document.createElement('script')
    gtm.async = true
    gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
    document.head.appendChild(gtm)
  }
}
