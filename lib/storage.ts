export const API_KEY_STORAGE = 'openai_api_key';
const CONVERSATIONS_STORAGE = 'ibem_conversations';

export interface StoredConversation {
  id: string;
  title: string;
  messages: {
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export function getApiKey(): string | null {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(API_KEY_STORAGE);
}

export function saveConversation(title: string, messages: StoredConversation['messages']): StoredConversation {
  const conversations = getConversations();
  const now = new Date().toISOString();
  const conversation: StoredConversation = {
    id: crypto.randomUUID(),
    title,
    messages,
    createdAt: now,
    updatedAt: now,
  };
  conversations.unshift(conversation);
  localStorage.setItem(CONVERSATIONS_STORAGE, JSON.stringify(conversations));
  return conversation;
}

export function getConversations(): StoredConversation[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(CONVERSATIONS_STORAGE);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}
