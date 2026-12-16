// Manda un evento al dataLayer de Google Tag Manager (lo inicializa index.html). En GTM cada evento dispara su
// conversión de Google Ads.
export function trackEvent(event: string, params: Record<string, string> = {}): void {
  const w = window as unknown as { dataLayer?: object[] }
  ;(w.dataLayer ??= []).push({ event, ...params })
}
