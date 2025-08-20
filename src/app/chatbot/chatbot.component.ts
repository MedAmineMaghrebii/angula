import { Component } from '@angular/core';
import { ChatService } from '../Services/chat-service.service';

@Component({
  selector: 'app-chatbot',
  standalone: false,
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {
  messages: { from: string, text: string }[] = [
    { from: 'bot', text: 'Bonjour ! Je suis votre assistant bancaire. Comment puis-je vous aider concernant les chèques en Tunisie ?' }
  ];
  userInput = '';
  isLoading = false;

  constructor(private chatService: ChatService) {}

  send() {
    if (!this.userInput.trim()) return;

    this.isLoading = true;
    const question = this.userInput;
    this.messages.push({ from: 'user', text: question });
    this.userInput = '';

    this.chatService.sendMessage(question).subscribe({
      next: (res) => {
        this.messages.push({ from: 'bot', text: res.response });
        this.isLoading = false;
        this.scrollToBottom();
      },
      error: (err) => {
        this.messages.push({ from: 'bot', text: 'Désolé, une erreur est survenue. Veuillez réessayer.' });
        this.isLoading = false;
        console.error('Chat error:', err);
      }
    });
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const chatContainer = document.querySelector('.messages');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  }
}
































