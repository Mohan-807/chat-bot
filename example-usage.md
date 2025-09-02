# Chat Widget Integration Example

This document shows how to integrate the Chat Widget library into your Angular application.

## Installation

```bash
npm install chat-widget primeng primeicons bootstrap @angular/animations
```

## Module Setup

```typescript
// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ChatWidgetModule } from 'chat-widget';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule, // Required for animations
    ChatWidgetModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

## Component Usage

```typescript
// app.component.ts
import { Component, ViewChild } from '@angular/core';
import { ChatWidgetComponent } from 'chat-widget';

@Component({
  selector: 'app-root',
  template: `
    <!-- Your app content -->
    <div class="header">
      <img src="assets/logo.png" (click)="openChat()" alt="Chat Support">
    </div>
    
    <!-- Chat Widget -->
    <chat-widget 
      #chatWidget
      [endpoint]="'https://your-api.com/chat'"
      [logoUrl]="'assets/company-logo.png'"
      [theme]="'light'"
      [primaryColor]="'#007bff'"
      [title]="'Customer Support'"
      [welcomeMessage]="'Hello! How can we help you today?'"
    ></chat-widget>
  `
})
export class AppComponent {
  @ViewChild('chatWidget') chatWidget!: ChatWidgetComponent;

  openChat() {
    this.chatWidget.open();
  }
}
```

## Styles Configuration

Add to your `angular.json` styles array:

```json
{
  "styles": [
    "node_modules/bootstrap/dist/css/bootstrap.min.css",
    "node_modules/primeicons/primeicons.css",
    "node_modules/primeng/resources/themes/lara-light-blue/theme.css",
    "node_modules/primeng/resources/primeng.min.css",
    "src/styles.css"
  ]
}
```

Or import in your `styles.css`:

```css
@import '~bootstrap/dist/css/bootstrap.min.css';
@import '~primeicons/primeicons.css';
@import '~primeng/resources/themes/lara-light-blue/theme.css';
@import '~primeng/resources/primeng.min.css';
```

## Backend API Example

Your REST API should handle POST requests like this:

```javascript
// Express.js example
app.post('/api/chat', (req, res) => {
  const { message, timestamp } = req.body;
  
  // Process message with your chatbot logic
  const botResponse = processMessage(message);
  
  res.json({
    message: botResponse,
    success: true,
    data: {
      timestamp: new Date().toISOString()
    }
  });
});
```

## WebSocket Example

```javascript
// WebSocket server example
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    const { message } = JSON.parse(data);
    
    // Process message
    const response = processMessage(message);
    
    // Send response back
    ws.send(JSON.stringify({
      message: response,
      timestamp: new Date().toISOString()
    }));
  });
});
```

## Advanced Configuration

```typescript
// Advanced usage with all options
export class AppComponent implements OnInit {
  @ViewChild('chatWidget') chatWidget!: ChatWidgetComponent;
  
  chatConfig = {
    endpoint: 'wss://your-websocket.com/chat',
    logoUrl: 'assets/logo.png',
    theme: 'dark' as const,
    primaryColor: '#28a745',
    title: 'AI Assistant',
    welcomeMessage: 'Hi! I\'m your AI assistant. Ask me anything!',
    useWebSocket: true
  };

  ngOnInit() {
    // Listen to chat service events
    this.chatService.messages$.subscribe(messages => {
      console.log('Messages updated:', messages);
    });
  }

  constructor(private chatService: ChatService) {}
}
```

```html
<chat-widget 
  #chatWidget
  [endpoint]="chatConfig.endpoint"
  [logoUrl]="chatConfig.logoUrl"
  [theme]="chatConfig.theme"
  [primaryColor]="chatConfig.primaryColor"
  [title]="chatConfig.title"
  [welcomeMessage]="chatConfig.welcomeMessage"
  [useWebSocket]="chatConfig.useWebSocket"
></chat-widget>
```

## Custom Styling

```css
/* Override default chat widget styles */
chat-widget {
  --chat-primary-color: #ff6b6b;
  --chat-bg-color: #f8f9fa;
  --chat-border-radius: 20px;
}

/* Custom trigger button */
.chat-trigger {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  background: var(--chat-primary-color);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.chat-trigger:hover {
  transform: scale(1.1);
}
```

This example demonstrates a complete integration of the Chat Widget library with all major features and customization options.