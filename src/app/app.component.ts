import { Component, ViewChild } from '@angular/core';
import { ChatWidgetComponent } from '../../projects/chat-widget/src/public-api';

/**
 * Demo Application Component
 * Shows how to integrate and use the Chat Widget Library
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styles: [`
    .demo-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .demo-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 2rem 0;
      color: white;
      text-align: center;
      margin-bottom: 3rem;
    }

    .demo-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .demo-main {
      padding: 2rem 0;
    }

    .card {
      border: none;
      border-radius: 15px;
    }

    .feature-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .chat-trigger {
      position: fixed;
      top: 30px;
      left: 30px;
      width: 60px;
      height: 60px;
      background: #007bff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
      transition: all 0.3s ease;
      z-index: 1000;
    }

    .chat-trigger:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-label {
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .btn-group .btn {
      flex: 1;
    }

    .features-grid {
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #dee2e6;
    }
  `]
})
export class AppComponent {
  @ViewChild('chatWidget') chatWidget!: ChatWidgetComponent;

  // this is Demo configuration
  currentTheme: 'light' | 'dark' = 'light';
  primaryColor: string = '#007bff';
  // COMMENTED OUT API/WebSocket properties for now so that we can integrate
  // apiEndpoint: string = 'https://jsonplaceholder.typicode.com/posts'; later 
  // useWebSocket: boolean = false;
  logoUrl: string = 'https://via.placeholder.com/40x40/007bff/ffffff?text=AI';// provide a valid url here


  //open chat
  openChat(): void {
    if (this.chatWidget) {
      this.chatWidget.open();
    }
  }

  //close chat
  closeChat(): void {
    if (this.chatWidget) {
      this.chatWidget.close();
    }
  }

  //toggle chat
  toggleChat(): void {
    if (this.chatWidget) {
      this.chatWidget.toggle();
    }
  }
}