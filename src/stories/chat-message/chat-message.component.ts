import { Component, Input } from '@angular/core';

@Component({
  selector: 'pet-chat-message',
  standalone: true,
  template: `
    <div class="chat-message" [class.sent]="sent" [class.received]="!sent">
      <div class="bubble">
        <p>{{ text }}</p>
      </div>
    </div>
  `,
  styleUrls: ['./chat-message.css']
})
export class ChatMessageComponent {
  @Input() text = '';
  @Input() sent = false; // false = recebida, true = enviada
}
