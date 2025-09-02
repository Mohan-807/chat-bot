# Chat Widget Library

A modern, customizable Angular 18 chat widget component built with PrimeNG and Bootstrap. Perfect for adding chatbot functionality to your Angular applications with a clean, professional UI.

## Features

- 🎨 **Modern UI/UX** - Clean, minimalistic design with smooth animations
- 🎯 **Highly Customizable** - Easily customize colors, themes, and branding
- 🌙 **Dark/Light Theme** - Built-in theme switching support
- 📱 **Responsive Design** - Works perfectly on all device sizes
- 🔌 **Multiple Communication Methods** - Supports both REST API and WebSocket
- ⚡ **High Performance** - Optimized with OnPush change detection
- 🛡️ **Type Safe** - Full TypeScript support with interfaces
- 📦 **Tree Shakable** - Minimal bundle size impact

## Installation

```bash
npm install chat-widget primeng primeicons bootstrap @angular/animations
```

## Quick Start

### 1. Import the Module

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ChatWidgetModule } from 'chat-widget';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ChatWidgetModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### 2. Add Styles

Add to your `angular.json` or import in your `styles.scss`:

```scss
@import '~bootstrap/dist/css/bootstrap.min.css';
@import '~primeicons/primeicons.css';
@import '~primeng/resources/themes/lara-light-blue/theme.css';
@import '~primeng/resources/primeng.min.css';
```

### 3. Use in Template

```html
<!-- Add chat widget to your app component -->
<chat-widget 
  #chatWidget
  [endpoint]="'https://your-api.com/chat'"
  [logoUrl]="'assets/your-logo.png'"
  [theme]="'light'"
  [primaryColor]="'#007bff'"
  [title]="'Customer Support'"
  [welcomeMessage]="'Hello! How can we help you today?'"
>
</chat-widget>

<!-- Your logo or trigger button -->
<img 
  src="assets/chat-icon.png" 
  (click)="chatWidget.open()"
  style="position: fixed; bottom: 20px; right: 20px; cursor: pointer;"
  alt="Open Chat"
/>
```

### 4. Component Integration

```typescript
import { Component, ViewChild } from '@angular/core';
import { ChatWidgetComponent } from 'chat-widget';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild('chatWidget') chatWidget!: ChatWidgetComponent;

  openChat() {
    this.chatWidget.open();
  }

  closeChat() {
    this.chatWidget.close();
  }

  toggleChat() {
    this.chatWidget.toggle();
  }
}
```

## Configuration Options

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `endpoint` | `string` | `''` | REST API endpoint or WebSocket URL |
| `logoUrl` | `string` | `''` | URL to your company logo |
| `theme` | `'light' \| 'dark'` | `'light'` | Chat widget theme |
| `primaryColor` | `string` | `'#007bff'` | Primary brand color |
| `title` | `string` | `'Chat Assistant'` | Chat header title |
| `placeholder` | `string` | `'Type your message...'` | Input placeholder text |
| `welcomeMessage` | `string` | `'Hello! How can I help you today?'` | Initial bot message |
| `useWebSocket` | `boolean` | `false` | Enable WebSocket communication |

## API Methods

| Method | Description |
|--------|-------------|
| `open()` | Opens the chat widget |
| `close()` | Closes the chat widget |
| `toggle()` | Toggles chat widget visibility |
| `clearChat()` | Clears all messages |

## REST API Integration

Your backend should accept POST requests with this format:

```json
{
  "message": "User message text",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

And respond with:

```json
{
  "message": "Bot response text",
  "success": true,
  "data": {}
}
```

## WebSocket Integration

Enable WebSocket mode by setting `useWebSocket="true"`. The widget will connect to the WebSocket endpoint and handle real-time messaging.

WebSocket message format:
```json
{
  "message": "Message content",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "type": "user_message"
}
```

## Theming & Customization

### CSS Custom Properties

The widget uses CSS custom properties for easy theming:

```css
:root {
  --chat-primary-color: #007bff;
  --chat-bg-color: #ffffff;
  --chat-text-color: #333333;
  --chat-border-color: #e9ecef;
  --chat-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  --chat-border-radius: 12px;
  --chat-transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Custom Styling

Override default styles by targeting the component:

```scss
chat-widget {
  --chat-primary-color: #ff6b6b;
  --chat-border-radius: 8px;
  
  .chat-widget-panel {
    max-width: 400px;
  }
}
```

## Advanced Usage

### Custom Message Handling

```typescript
import { ChatService } from 'chat-widget';

constructor(private chatService: ChatService) {}

ngOnInit() {
  // Subscribe to messages
  this.chatService.messages$.subscribe(messages => {
    console.log('Current messages:', messages);
  });
  
  // Add custom message
  this.chatService.addMessage({
    id: 'custom-1',
    content: 'Custom message',
    sender: 'bot',
    timestamp: new Date(),
    type: 'text'
  });
}
```

### Multiple Chat Instances

You can have multiple chat widgets with different configurations:

```html
<chat-widget 
  #supportChat
  [endpoint]="'https://api.com/support'"
  [title]="'Customer Support'"
  [primaryColor]="'#007bff'"
>
</chat-widget>

<chat-widget 
  #salesChat
  [endpoint]="'https://api.com/sales'"
  [title]="'Sales Assistant'"
  [primaryColor]="'#28a745'"
>
</chat-widget>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues and questions:
- Create an issue on GitHub
- Check the documentation
- Review the example implementations

---

**Built with ❤️ using Angular 18, PrimeNG, and Bootstrap**