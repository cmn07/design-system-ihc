import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, MatButtonModule, MatInputModule],
  template: `
    <div class="chat-input-container">
      <button mat-icon-button class="icon-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M15.3333 29.3333C13.2889 29.3333 11.5556 28.6222 10.1333 27.2C8.71111 25.7778 8 24.0444 8 22V7.99999C8 6.53332 8.52222 5.27777 9.56667 4.23332C10.6111 3.18888 11.8667 2.66666 13.3333 2.66666C14.8 2.66666 16.0556 3.18888 17.1 4.23332C18.1444 5.27777 18.6667 6.53332 18.6667 7.99999V20.6667C18.6667 21.6 18.3444 22.3889 17.7 23.0333C17.0556 23.6778 16.2667 24 15.3333 24C14.4 24 13.6111 23.6778 12.9667 23.0333C12.3222 22.3889 12 21.6 12 20.6667V7.99999H14V20.6667C14 21.0444 14.1278 21.3611 14.3833 21.6167C14.6389 21.8722 14.9556 22 15.3333 22C15.7111 22 16.0278 21.8722 16.2833 21.6167C16.5389 21.3611 16.6667 21.0444 16.6667 20.6667V7.99999C16.6667 7.06666 16.3444 6.27777 15.7 5.63332C15.0556 4.98888 14.2667 4.66666 13.3333 4.66666C12.4 4.66666 11.6111 4.98888 10.9667 5.63332C10.3222 6.27777 10 7.06666 10 7.99999V22C10 23.4667 10.5222 24.7222 11.5667 25.7667C12.6111 26.8111 13.8667 27.3333 15.3333 27.3333C16.8 27.3333 18.0556 26.8111 19.1 25.7667C20.1444 24.7222 20.6667 23.4667 20.6667 22V7.99999H22.6667V22C22.6667 24.0444 21.9556 25.7778 20.5333 27.2C19.1111 28.6222 17.3778 29.3333 15.3333 29.3333Z" fill="#1D1B20"/>
</svg>
      </button>

      <input
        [(ngModel)]="message"
        (keyup.enter)="sendMessage()"
        type="text"
        [placeholder]="placeholder"
        class="chat-input"
      />

      <button mat-icon-button class="icon-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M15.9998 18.6667C14.8887 18.6667 13.9443 18.2778 13.1665 17.5C12.3887 16.7222 11.9998 15.7778 11.9998 14.6667V6.66666C11.9998 5.55555 12.3887 4.6111 13.1665 3.83332C13.9443 3.05555 14.8887 2.66666 15.9998 2.66666C17.1109 2.66666 18.0554 3.05555 18.8332 3.83332C19.6109 4.6111 19.9998 5.55555 19.9998 6.66666V14.6667C19.9998 15.7778 19.6109 16.7222 18.8332 17.5C18.0554 18.2778 17.1109 18.6667 15.9998 18.6667ZM14.6665 28V23.9C12.3554 23.5889 10.4443 22.5555 8.93317 20.8C7.42206 19.0444 6.6665 17 6.6665 14.6667H9.33317C9.33317 16.5111 9.98317 18.0833 11.2832 19.3833C12.5832 20.6833 14.1554 21.3333 15.9998 21.3333C17.8443 21.3333 19.4165 20.6833 20.7165 19.3833C22.0165 18.0833 22.6665 16.5111 22.6665 14.6667H25.3332C25.3332 17 24.5776 19.0444 23.0665 20.8C21.5554 22.5555 19.6443 23.5889 17.3332 23.9V28H14.6665ZM15.9998 16C16.3776 16 16.6943 15.8722 16.9498 15.6167C17.2054 15.3611 17.3332 15.0444 17.3332 14.6667V6.66666C17.3332 6.28888 17.2054 5.97221 16.9498 5.71666C16.6943 5.4611 16.3776 5.33332 15.9998 5.33332C15.6221 5.33332 15.3054 5.4611 15.0498 5.71666C14.7943 5.97221 14.6665 6.28888 14.6665 6.66666V14.6667C14.6665 15.0444 14.7943 15.3611 15.0498 15.6167C15.3054 15.8722 15.6221 16 15.9998 16Z" fill="#1D1B20"/>
</svg>
      </button>

      <button mat-icon-button class="send-button" (click)="sendMessage()">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M4 26.6667V5.33334L29.3333 16L4 26.6667ZM6.66667 22.6667L22.4667 16L6.66667 9.33334V14L14.6667 16L6.66667 18V22.6667ZM6.66667 22.6667V16V9.33334V14V18V22.6667Z" fill="#000505"/>
</svg>
      </button>
    </div>
  `,
  styleUrls: ['./chat-input.css']
})
export class ChatInputComponent {
  @Input() placeholder: string = 'Comece a escrever aqui';
  @Output() messageSend = new EventEmitter<string>();
  message: string = '';

  sendMessage() {
    const trimmed = this.message.trim();
    if (trimmed) {
      this.messageSend.emit(trimmed);
      this.message = '';
    }
  }
}
