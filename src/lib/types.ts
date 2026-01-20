export interface Writer {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  subscriptionPrice: number;
}

export interface Newsletter {
  id: string;
  writerId: string;
  title: string;
  content: string;
  publishedAt: string;
  preview: string;
}

export interface Subscriber {
  id: string;
  email: string;
  writerId: string;
  subscribedAt: string;
}
