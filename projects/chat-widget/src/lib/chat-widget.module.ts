import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// PrimeNG Modules
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PanelModule } from 'primeng/panel';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { TooltipModule } from 'primeng/tooltip';
import { AvatarModule } from 'primeng/avatar';

import { ChatWidgetComponent } from './components/chat-widget.component';
import { ChatService } from './services/chat.service';

/**
 * Chat Widget Module
 * Provides a complete chat widget solution with PrimeNG and Bootstrap integration
 */
@NgModule({
  declarations: [
    ChatWidgetComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    // PrimeNG Modules
    ButtonModule,
    InputTextModule,
    PanelModule,
    ScrollPanelModule,
    TooltipModule,
    AvatarModule
  ],
  providers: [
    ChatService
  ],
  exports: [
    ChatWidgetComponent
  ]
})
export class ChatWidgetModule { }