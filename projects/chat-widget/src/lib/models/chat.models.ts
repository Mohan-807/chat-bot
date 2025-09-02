/**
 * Interface definitions for the chat widget
 */

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'image' | 'file';
}

export interface ChatConfig {
  endpoint: string;
  logoUrl?: string;
  theme: 'light' | 'dark';
  primaryColor?: string;
  title?: string;
  placeholder?: string;
  welcomeMessage?: string;
}

export interface ChatResponse {
  message: string;
  success: boolean;
  data?: any;
}

export type ChatTheme = 'light' | 'dark';