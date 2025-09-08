export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  active: boolean;
  joinDate: string;
  currentBooks: number;
  totalBooks: number;
  phone?: string;
  address?: string;
}