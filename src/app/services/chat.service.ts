import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { ChatMessage, ChatRequest, ChatResponse } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private readonly apiUrl = 'https://localhost:7033/api/chat';
  private readonly http = inject(HttpClient);
  
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  constructor() {
    this.addWelcomeMessage();
  }

  sendMessage(message: string): Observable<ChatResponse> {
    const userId = this.getCurrentUserId();
    
    const chatRequest: ChatRequest = {
      message,
      userId,
      timestamp: new Date()
    };

    // Add user message to chat
    this.addMessage({
      message,
      isUser: true,
      timestamp: new Date()
    });

    return this.http.post<ChatResponse>(`${this.apiUrl}/message`, chatRequest);
  }

  addMessage(message: ChatMessage): void {
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, message]);
  }

  addBotResponse(response: string): void {
    this.addMessage({
      message: response,
      isUser: false,
      timestamp: new Date()
    });
  }

  private addWelcomeMessage(): void {
    this.addMessage({
      message: "👋 Welcome to FlatSales! I'm here to help you find your perfect home. You can ask me about available flats, prices, amenities, and more!",
      isUser: false,
      timestamp: new Date()
    });
  }

  private getCurrentUserId(): string {
    let userId = localStorage.getItem('chatUserId');
    if (!userId) {
      userId = 'user-' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chatUserId', userId);
    }
    return userId;
  }
}
