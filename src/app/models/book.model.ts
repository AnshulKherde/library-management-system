export interface Book {
  id: number;
  title: string;
  author: string;
  type: string;
  copies: number;
  available: boolean;
  isbn?: string;
  publishedYear?: number;
  description?: string;
}

