import { Component, ChangeDetectionStrategy } from '@angular/core'

import { Router, RouterLink } from '@angular/router'
import { ScrollService } from '../../services/scroll/scroll.service'
import { cookiesOpen } from '../cookie-banner/cookie-banner.component'

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  constructor(
    private router: Router,
    private scrollService: ScrollService,
  ) {}

  // Reabre el banner de cookies para cambiar la elección.
  openCookies(): void {
    cookiesOpen.set(true)
  }

  goToTopAfterNavigation(): void {
    this.scrollService.scrollToTopAfterNextNavigation(this.router)
  }
}
