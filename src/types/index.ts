export interface Product {
  id: string;
  name: string;
  description: string;
  price?: string;
  exchangeItem?: string;
  category: 'book' | 'wine' | 'vintage' | 'handmade';
  image: string;
  seller: string;
  stickers: string[];
  tags: string[];
  isExchangeOnly: boolean;
}

export interface Inspiration {
  id: string;
  type: 'poem' | 'photo' | 'lyric' | 'quote';
  content: string;
  author?: string;
  image?: string;
  pickedCount: number;
  tags: string[];
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  soulBoardItems: SoulBoardItem[];
  tags: string[];
}

export interface SoulBoardItem {
  id: string;
  type: 'text' | 'image' | 'sticker';
  content: string;
  x: number;
  y: number;
  rotate: number;
  scale: number;
}

export interface ChatRoom {
  id: string;
  title: string;
  participants: number;
  tags: string[];
  isActive: boolean;
}

export interface DailySurprise {
  id: string;
  title: string;
  description: string;
  type: 'chat' | 'voice' | 'secret';
  availableHours?: { start: number; end: number };
  isUnlocked: boolean;
}
