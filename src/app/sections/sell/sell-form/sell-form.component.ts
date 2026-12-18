import { RouterLink } from '@angular/router'
import {
  Component,
  DestroyRef,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core'
import { FormsModule, NgForm } from '@angular/forms'
import { Router } from '@angular/router'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ButtonComponent } from '../../../components/button/button.component'
import { EmailService } from '../../../services/email/email.service'
import { ToastService } from '../../../services/toast/toast.service'
import { Mail } from '../../../models/mail'
import { trackEvent } from '../../../utils/track-event'

// Formulario corto de tasación para la landing de los anuncios: al enviarlo lleva a /vender/gracias.
@Component({
  selector: 'app-sell-form',
  imports: [FormsModule, ButtonComponent, RouterLink],
  templateUrl: './sell-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../../contact/contact-form/contact-form.component.css',
})
export class SellFormComponent {
  propertyTypes = ['Departamento', 'Casa', 'PH', 'Terreno', 'Local u oficina', 'Otro']

  fullName = ''
  phone = ''
  neighborhood = ''
  propertyType = ''
  alsoBuying = ''
  isSubmitting = false

  private emailService = inject(EmailService)
  private toastService = inject(ToastService)
  private router = inject(Router)
  private destroyRef = inject(DestroyRef)

  onSubmit(form: NgForm): void {
    if (this.isSubmitting || form.invalid) return
    this.isSubmitting = true

    const mail: Mail = {
      site: 'pauladallochio',
      subject: 'Tasación (página Vender)',
      name: this.fullName,
      phone: this.phone,
      fields: [
        { label: 'Barrio', value: this.neighborhood },
        { label: 'Tipo de propiedad', value: this.propertyType },
        { label: '¿También quiere comprar?', value: this.alsoBuying },
      ],
    }

    this.emailService
      .sendEmail(mail)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          trackEvent('form_submit', { form_name: 'vender' })
          this.router.navigate(['/vender/gracias'])
        },
        error: () => {
          this.isSubmitting = false
          this.toastService.show(
            'No pudimos enviar tus datos. Intentá de nuevo en unos minutos o escribinos por WhatsApp.',
            'error',
          )
        },
      })
  }
}
