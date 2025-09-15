export interface AIModel {
  id: string;
  name: string;
  description: string;
  provider: string;
  capabilities: string[];
  maxTokens: number;
  costPer1K: number;
  category: 'chat' | 'completion' | 'code' | 'image' | 'audio';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  tokens?: number;
  model?: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
}

export interface ChatParameters {
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
  stop: string[];
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  model: string;
  parameters: ChatParameters;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppState {
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  selectedModel: AIModel | null;
  parameters: ChatParameters;
  templates: PromptTemplate[];
  theme: 'light' | 'dark' | 'system';
  sidebarOpen: boolean;
}

export interface APIResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}