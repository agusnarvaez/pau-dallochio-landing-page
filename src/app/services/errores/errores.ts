import { ErrorHandler, Injectable } from '@angular/core'
import * as Sentry from '@sentry/browser'

// Errores del navegador a GlitchTip (self-hosted en el VPS de bapps) y de ahí a la Bandeja de bapps-console.
// Sin DSN (dev, QA) no hace nada. Nada del visitante sale: sin PII, sin breadcrumbs (pueden traer URLs con datos),
// sin cuerpo ni query de la petición. Solo errores del propio sitio (allowUrls), no de extensiones.
export function iniciarErrores(dsn: string, environment: string): boolean {
  if (!dsn) return false
  Sentry.init({
    dsn,
    environment,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [], urlQueryParams: false },
    tracesSampleRate: 0,
    allowUrls: [location.origin],
    beforeBreadcrumb: () => null,
    beforeSend: limpiar,
  })
  return true
}

export function limpiar(event: Sentry.ErrorEvent): Sentry.ErrorEvent {
  if (event.request) {
    delete event.request.data
    delete event.request.cookies
    delete event.request.query_string
    if (event.request.url) event.request.url = sinQuery(event.request.url)
  }
  delete event.user
  return event
}

const sinQuery = (url: string) => url.split(/[?#]/)[0].slice(0, 200)

// Una petición que falló por red (status 0) o por el servidor (5xx), con los tags que lee la Bandeja. Los 4xx son
// del formulario (validación, rate limit): no se reportan.
export function reportarPeticion(
  error: { status?: number; url?: string | null; message?: string },
  method: string,
  capturar: typeof Sentry.captureException = Sentry.captureException,   // inyectable para el test
): void {
  const status = error.status ?? 0
  if (status !== 0 && status < 500) return
  capturar(new Error(`${method} ${sinQuery(error.url ?? '')} → ${status}`), {
    tags: { 'http.method': method, url: sinQuery(error.url ?? ''), 'http.status_code': String(status) },
  })
}

// Angular atrapa los errores de los componentes y no los deja llegar a window.onerror: se reportan acá.
@Injectable()
export class ErroresHandler extends ErrorHandler {
  override handleError(error: unknown): void {
    Sentry.captureException((error as { rejection?: unknown })?.rejection ?? error)
    super.handleError(error)
  }
}
