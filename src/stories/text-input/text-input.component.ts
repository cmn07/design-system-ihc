import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="text-input-container">
      <label *ngIf="label" class="text-input-label">{{ label }}</label>
      <input
        [type]="type"
        [placeholder]="placeholder"
        [(ngModel)]="value"
        class="text-input-field"
      />
    </div>
  `,
  styleUrls: ['./text-input.css']
})
export class TextInputComponent {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: 'text' | 'password' | 'date' = 'text';
  @Input() value: string = '';
}
