export interface Transaction {
  id: number;
  userId: number;
  userName: string;
  bookId: number;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  returned: boolean;
  overdue?: boolean;
}