import { Component, ChangeDetectionStrategy } from '@angular/core'

import { ButtonComponent } from '../../../components/button/button.component'
import { Router } from '@angular/router'
import {
  FiltersService,
  OperationType,
} from '../../../services/filters/filters.service'
import { ScrollService } from '../../../services/scroll/scroll.service'

@Component({
  selector: 'app-home-banner',
  imports: [ButtonComponent],
  templateUrl: './home-banner.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home-banner.component.css',
})
export class HomeBannerComponent {
  constructor(
    private router: Router,
    private filtersService: FiltersService,
    private scrollService: ScrollService,
  ) {}

  searchProducts(operation: OperationType): void {
    // add y no toggle: volver al inicio y repetir la búsqueda no puede apagar el filtro.
    this.filtersService.add({ name: 'operation_type', value: operation })
    this.scrollService.scrollToTopAfterNextNavigation(this.router)
    this.router.navigate(['/catalogo'])
  }
}
