import { Component, OnInit } from '@angular/core';
import { ChatMessage, ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chatbox',
  templateUrl: './chatbox.component.html',
  styleUrls: ['./chatbox.component.css']
})
export class ChatboxComponent implements OnInit {
  messages: ChatMessage[] = [];
  inputText: string = '';
  isLoading: boolean = false;
  isOpen: boolean = false;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {}

  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }

  sendMessage(): void {
    if (!this.inputText.trim()) return;

    this.messages.push({ role: 'user', content: this.inputText });
    const userMessage = this.inputText;
    this.inputText = '';
    this.isLoading = true;

    this.chatService.sendMessage(userMessage).subscribe({
      next: (res) => {
        this.messages.push({ role: 'bot', content: res.reply });
        this.isLoading = false;
      },
      error: () => {
        this.messages.push({ role: 'bot', content: 'Có lỗi xảy ra, vui lòng thử lại.' });
        this.isLoading = false;
      }
    });
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.sendMessage();
  }
}
