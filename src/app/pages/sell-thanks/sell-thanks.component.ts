import { Component, ChangeDetectionStrategy } from '@angular/core'
import { ButtonComponent } from '../../components/button/button.component'

@Component({
  selector: 'app-sell-thanks',
  imports: [ButtonComponent],
  templateUrl: './sell-thanks.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sell-thanks.component.css',
})
export class SellThanksComponent {}
