import { ProductService } from './../../services/product/product.service'
import {
  Component,
  DestroyRef,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core'

import { ProductsBannerComponent } from '../../sections/products/products-banner/products-banner.component'
import { ProductsFilterComponent } from '../../sections/products/products-filter/products-filter.component'
import { ProductsCardComponent } from '../../sections/products/products-card/products-card.component'
import { ProductsMapComponent } from './components/products-map/products-map.component'
import { Product } from '../../models/product'
import { ButtonComponent } from '../../components/button/button.component'
import { LoaderService } from '../../services/loader/loader.service'
import {
  EMPTY,
  Subject,
  catchError,
  distinctUntilChanged,
  finalize,
  map,
  merge,
  switchMap,
  timer,
} from 'rxjs'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { SeoService } from '../../services/seo/seo.service'

@Component({
  selector: 'app-products',
  imports: [
    ProductsBannerComponent,
    ProductsFilterComponent,
    ProductsCardComponent,
    ProductsMapComponent,
    ButtonComponent,
  ],
  templateUrl: './products.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  list: Product[] = []
  viewMode: 'list' | 'map' = 'list'
  hasLoadError = false
  isLoading = false
  private destroyRef = inject(DestroyRef)
  private readonly retry$ = new Subject<void>()

  constructor(
    private productService: ProductService,
    private loaderService: LoaderService,
    private seoService: SeoService,
  ) {}

  selectedFilters = () => this.productService.filters()

  toggleView(): void {
    this.viewMode = this.viewMode === 'list' ? 'map' : 'list'
  }

  private readonly filterLabelMap: Record<string, string> = {
    operation_type: 'Operación',
    type: 'Tipo',
    rooms: 'Ambientes',
    minPrice: 'Precio desde',
    maxPrice: 'Precio hasta',
    order_by: 'Ordenar por',
    order: 'Dirección',
  }

  hasActiveFilters = () => Object.keys(this.selectedFilters()).length > 0

  activeFiltersCount = () => Object.keys(this.selectedFilters()).length

  clearAllFilters() {
    this.productService.filtersService.clear()
  }

  activeFilterSummary = () => {
    return Object.entries(this.selectedFilters()).map(([key, value]) => {
      const label = this.filterLabelMap[key] ?? key
      return `${label}: ${value}`
    })
  }

  updateProductsList() {
    this.retry$.next()
  }

  propertiesAmount = () => this.list.length

  listIsEmpty = () => this.list.length === 0

  typeOfOperation = () => {
    if (this.productService.filters()['operation_type'] == 'Venta')
      return 'compra'

    if (this.productService.filters()['operation_type'] == 'Alquiler')
      return 'alquiler'

    return 'compra o alquiler'
  }

  ngOnInit() {
    merge(
      this.productService.filtersService.filters$.pipe(
        map((filters) => JSON.stringify(filters)),
        distinctUntilChanged(),
        map(() => 250),
      ),
      this.retry$.pipe(map(() => 0)),
    )
      .pipe(
        switchMap((delay) => {
          this.hasLoadError = false
          this.isLoading = true
          this.loaderService.showLoading()
          return timer(delay).pipe(
            switchMap(() => this.productService.getAll()),
            catchError(() => {
              this.hasLoadError = true
              this.list = []
              this.seoService.clearCatalogStructuredData()
              this.seoService.clearBreadcrumbStructuredData()
              return EMPTY
            }),
            finalize(() => {
              this.isLoading = false
              this.loaderService.hideLoading()
            }),
          )
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((products) => {
        this.list = products
        this.seoService.setCatalogStructuredData(products)
      })
  }

  ngOnDestroy(): void {
    this.seoService.clearCatalogStructuredData()
    this.seoService.clearBreadcrumbStructuredData()
  }
}
