
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Molecular' | 'Classics' | 'Synthesis';
  image: string;
}

export enum UserRole {
  GUEST = 'GUEST',
  MEMBER = 'MEMBER',
  ADMIN = 'ADMIN'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
