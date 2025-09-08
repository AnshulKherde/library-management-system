import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactions: Transaction[] = [
    {
      id: 1,
      userId: 1,
      userName: 'John Doe',
      bookId: 1,
      bookTitle: 'The Great Gatsby',
      borrowDate: '2024-03-01',
      dueDate: '2024-03-15',
      returned: false,
      overdue: false
    },
    {
      id: 2,
      userId: 2,
      userName: 'Jane Smith',
      bookId: 2,
      bookTitle: 'To Kill a Mockingbird',
      borrowDate: '2024-03-05',
      dueDate: '2024-03-19',
      returned: false,
      overdue: false
    }
  ];

  getTransactions(): Observable<Transaction[]> {
    return of(this.transactions);
  }

  getTransaction(id: number): Observable<Transaction | undefined> {
    const transaction = this.transactions.find(t => t.id === id);
    return of(transaction);
  }

  markAsReturned(id: number): Observable<boolean> {
    const transaction = this.transactions.find(t => t.id === id);
    if (transaction) {
      transaction.returned = true;
      transaction.returnDate = new Date().toISOString().split('T')[0];
      return of(true);
    }
    return of(false);
  }

  extendDueDate(id: number, newDueDate: string): Observable<boolean> {
    const transaction = this.transactions.find(t => t.id === id);
    if (transaction) {
      transaction.dueDate = newDueDate;
      return of(true);
    }
    return of(false);
  }
}