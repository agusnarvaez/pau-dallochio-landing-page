import { Component, Input, ChangeDetectionStrategy } from '@angular/core'

@Component({
  selector: 'app-faq-item',
  templateUrl: './faq-item.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './faq-item.component.css',
})
export class FaqItemComponent {
  @Input() question: string
  @Input() answer: string
  constructor() {
    this.question = ''
    this.answer = ''
  }
}
