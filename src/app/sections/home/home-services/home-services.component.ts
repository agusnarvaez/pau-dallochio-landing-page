import { Component, ChangeDetectionStrategy } from '@angular/core'

export interface ServiceEntry {
  icon: string
  title: string
  text: string
}

export const HOME_SERVICES: ServiceEntry[] = [
  {
    icon: 'fa-solid fa-tag',
    title: 'Venta',
    text: 'Tasación, estrategia comercial y acompañamiento hasta la escritura.',
  },
  {
    icon: 'fa-solid fa-magnifying-glass',
    title: 'Compra',
    text: 'Búsqueda selectiva, visitas acompañadas y negociación.',
  },
  {
    icon: 'fa-solid fa-key',
    title: 'Alquiler',
    text: 'Publicación, selección de inquilinos y gestión del contrato.',
  },
  {
    icon: 'fa-solid fa-scale-balanced',
    title: 'Tasaciones',
    text: 'Relevamiento detallado de la propiedad y valor de mercado fundamentado.',
  },
  {
    icon: 'fa-solid fa-file-signature',
    title: 'Sucesiones',
    text: 'Acompañamos la venta de inmuebles en sucesión, junto al equipo legal y notarial.',
  },
  {
    icon: 'fa-solid fa-folder-open',
    title: 'Gestoría de informes en CABA',
    text: 'Gestionamos los informes que tu operación necesita: dominio, inhibición, catastro y partidas.',
  },
]

@Component({
  selector: 'app-home-services',
  imports: [],
  templateUrl: './home-services.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home-services.component.css',
})
export class HomeServicesComponent {
  services = HOME_SERVICES
}
