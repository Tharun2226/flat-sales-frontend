export interface ChatMessage {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  userId: string;
  timestamp: Date;
}

export interface ChatResponse {
  response: string;
  isSuccess: boolean;
  errorMessage?: string;
  timestamp: Date;
}
