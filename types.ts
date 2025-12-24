
export interface ProjectVersion {
  id: string;
  html: string;
  timestamp: number;
  label?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  html: string;
  css: string;
  updatedAt: string;
  previewUrl: string;
  history?: ProjectVersion[];
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export enum SubscriptionPlan {
  FREE = 'FREE',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE'
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  plan: SubscriptionPlan;
  joinedAt: string;
}
