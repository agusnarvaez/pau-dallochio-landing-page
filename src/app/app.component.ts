import { Component, ChangeDetectionStrategy } from '@angular/core'
import { CommonModule } from '@angular/common'
import { Router, RouterOutlet } from '@angular/router'
import { HeaderComponent } from './components/header/header.component'
import { FooterComponent } from './components/footer/footer.component'
import { LoaderService } from './services/loader/loader.service'
import { ToastContainerComponent } from './components/toast-container/toast-container.component'
import { CookieBannerComponent } from './components/cookie-banner/cookie-banner.component'
import { SeoService } from './services/seo/seo.service'
import { environment } from '../environments/environment'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ToastContainerComponent,
    CookieBannerComponent,
  ],
})
export class AppComponent {
  constructor(
    private loaderService: LoaderService,
    private seoService: SeoService,
    private router: Router,
  ) {
    this.seoService.init()
    if (environment.review) this.loadReviewTool()
  }

  // Herramienta de revisión (marcar zonas y mandarlas por mail). Solo con REVIEW=1 en el build (testing).
  private loadReviewTool(): void {
    const css = document.createElement('link')
    css.rel = 'stylesheet'
    css.href = 'assets/revision/revision.css'
    const js = document.createElement('script')
    js.type = 'module'
    js.src = 'assets/revision/revision.js'
    document.head.append(css, js)
  }
  // En Vender (la landing de los anuncios) el WhatsApp ya llega como pedido de tasación.
  whatsappHref = (): string =>
    `https://wa.me/5491140856083?text=${encodeURIComponent(
      this.router.url.startsWith('/vender')
        ? 'Hola Paula, quiero tasar mi propiedad en...'
        : 'Hola Paula! Estuve revisando tu web y me pareció importante contactarte para realizarte una consulta.',
    )}`

  show = false
  title = 'pau-dallochio-landing-page'

  isLoading$ = this.loaderService.loading$
}
