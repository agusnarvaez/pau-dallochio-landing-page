import { ApplicationConfig, ErrorHandler } from '@angular/core'
import { ErroresHandler } from './services/errores/errores'
import { provideRouter, withInMemoryScrolling } from '@angular/router'

import { routes } from './app.routes'
import {
  provideHttpClient,
  withJsonpSupport,
  withXhr,
} from '@angular/common/http'

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
    ),
    provideHttpClient(withXhr(), withJsonpSupport()),
    { provide: ErrorHandler, useClass: ErroresHandler },
  ],
}
