import { Component, ChangeDetectionStrategy } from '@angular/core'
import { cookiesOpen } from '../../components/cookie-banner/cookie-banner.component'

// Política de privacidad (Ley 25.326). Plantilla y criterio: docs/estandar/legal.md de bapps-console.
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyComponent {
  openCookies(): void {
    cookiesOpen.set(true)
  }
}
