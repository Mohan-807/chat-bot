import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';

import { ChatService } from '../services/chat.service';
import { ChatMessage, ChatTheme } from '../models/chat.models';
import { Subject, takeUntil } from 'rxjs';

/**
 * This is Main Chat Widget Component
 * this Provides a modern, customizable chat interface
 */
@Component({
  selector: 'chat-widget',
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatWidgetComponent implements OnInit, OnDestroy {
  @Input() endpoint: string = '';
  @Input() logoUrl: string = '';
  @Input() theme: ChatTheme = 'light';
  @Input() primaryColor: string = '#007bff';
  @Input() title: string = 'Chat Assistant';
  @Input() placeholder: string = 'Type your message...';
  @Input() welcomeMessage: string = 'Hello! How can I help you today?';
  @Input() useWebSocket: boolean = false;

  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: ElementRef;

  public isVisible: boolean = false;
  public currentMessage: string = '';
  public messages: ChatMessage[] = [];
  public isTyping: boolean = false;
  public isSending: boolean = false;
  public isConnected: boolean = false;

  private destroy$ = new Subject<void>();

  constructor(
    private chatService: ChatService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initializeChat();
    this.subscribeToMessages();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.chatService.disconnect();
  }

  private initializeChat(): void {
    if (this.useWebSocket && this.endpoint) {
      const wsUrl = this.endpoint.replace('http', 'ws');
      console.log('Initializing WebSocket connection to:', wsUrl);
      this.chatService.initWebSocket(wsUrl);
    }

    if (this.welcomeMessage) {
      const welcomeMsg: ChatMessage = {
        id: this.generateId(),
        content: this.welcomeMessage,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
      this.chatService.addMessage(welcomeMsg);
    }
  }

  private subscribeToMessages(): void {
    this.chatService.messages$
      .pipe(takeUntil(this.destroy$))
      .subscribe(messages => {
        this.messages = messages;
        this.cdr.detectChanges();
        this.scrollToBottom();
      });

    this.chatService.connectionStatus$
      .pipe(takeUntil(this.destroy$))
      .subscribe(status => {
        this.isConnected = status;
        this.cdr.detectChanges();
      });
  }

  public open(): void {
    this.isVisible = true;
    this.cdr.detectChanges();

    setTimeout(() => {
      if (this.messageInput?.nativeElement) {
        this.messageInput.nativeElement.focus();
      }
    }, 300);
  }

  public close(): void {
    this.isVisible = false;
    this.cdr.detectChanges();
  }

  public toggle(): void {
    if (this.isVisible) {
      this.close();
    } else {
      this.open();
    }
  }

  public sendMessage(): void {
    if (!this.currentMessage.trim() || this.isSending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: this.generateId(),
      content: this.currentMessage.trim(),
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    this.chatService.addMessage(userMessage);
    const messageText = this.currentMessage.trim();
    this.currentMessage = '';
    this.isSending = true;
    this.isTyping = true;
    this.cdr.detectChanges();

    if (this.useWebSocket) {
      this.chatService.sendMessageWebSocket(messageText);
      this.isSending = false;
      this.isTyping = false;
    } else {
      this.chatService.sendMessageRest(this.endpoint, messageText)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            this.isTyping = false;
            const botMessage: ChatMessage = {
              id: this.generateId(),
              content: response.message || 'No response received',
              sender: 'bot',
              timestamp: new Date(),
              type: 'text'
            };
            this.chatService.addMessage(botMessage);
            this.isSending = false;
            this.cdr.detectChanges();
          },
          error: (error) => {
            this.isTyping = false;
            console.error('Chat error:', error);
            const errorMessage: ChatMessage = {
              id: this.generateId(),
              content: 'Sorry, I encountered an error. Please try again.',
              sender: 'bot',
              timestamp: new Date(),
              type: 'text'
            };
            this.chatService.addMessage(errorMessage);
            this.isSending = false;
            this.cdr.detectChanges();
          }
        });
    }
  }

  public clearChat(): void {
    this.chatService.clearMessages();
  }

  public formatTime(timestamp: Date): string {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  public trackMessage(index: number, message: ChatMessage): string {
    return message.id;
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const container = this.messagesContainer?.nativeElement;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 0);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
