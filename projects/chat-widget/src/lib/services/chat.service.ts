import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { ChatMessage, ChatResponse } from '../models/chat.models';

/**
 * Service for handling chat communication via REST API or WebSocket
 */
@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  private wsSubject: WebSocketSubject<any> | null = null;
  private connectionStatusSubject = new BehaviorSubject<boolean>(false);

  public messages$ = this.messagesSubject.asObservable();
  public connectionStatus$ = this.connectionStatusSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Initialize WebSocket connection
   */
  initWebSocket(wsUrl: string): void {
    if (this.wsSubject) {
      this.wsSubject.complete();
    }

    this.wsSubject = webSocket({
      url: wsUrl,
      openObserver: {
        next: () => {
          console.log('WebSocket connection opened');
          this.connectionStatusSubject.next(true);
        }
      },
      closeObserver: {
        next: () => {
          console.log('WebSocket connection closed');
          this.connectionStatusSubject.next(false);
        }
      }
    });

    this.wsSubject.subscribe({
      next: (response) => this.handleIncomingMessage(response),
      error: (err) => console.error('WebSocket error:', err),
      complete: () => console.log('WebSocket connection completed')
    });
  }

  /**
   * Send message via REST API
   */
  sendMessageRest(endpoint: string, message: string): Observable<ChatResponse> {
    const payload = {
      message,
      timestamp: new Date().toISOString()
    };

    return this.http.post<ChatResponse>(endpoint, payload);
  }

  /**
   * Send message via WebSocket
   */
  sendMessageWebSocket(message: string): void {
    if (this.wsSubject && !this.wsSubject.closed) {
      const payload = {
        message,
        timestamp: new Date().toISOString(),
        type: 'user_message'
      };
      this.wsSubject.next(payload);
    }
  }

  /**
   * Add message to chat history
   */
  addMessage(message: ChatMessage): void {
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, message]);
  }

  /**
   * Clear chat history
   */
  clearMessages(): void {
    this.messagesSubject.next([]);
  }

  /**
   * Get current messages
   */
  getMessages(): ChatMessage[] {
    return this.messagesSubject.value;
  }

  /**
   * Handle incoming WebSocket message
   */
  private handleIncomingMessage(response: any): void {
    const botMessage: ChatMessage = {
      id: this.generateId(),
      content: response.message || response.content || 'No response',
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    };

    this.addMessage(botMessage);
  }

  /**
   * Generate unique ID for messages
   */
  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Disconnect WebSocket
   */
  disconnect(): void {
    if (this.wsSubject) {
      this.wsSubject.complete();
      this.wsSubject = null;
      this.connectionStatusSubject.next(false);
    }
  }
}