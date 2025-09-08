import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserNavbarComponent } from '../shared/user-navbar/user-navbar.component';
import { Book } from '../../../models/book.model';
import { Transaction } from '../../../models/transaction.model';
import { BookService } from '../../../services/book.service';
import { TransactionService } from '../../../services/transaction.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
  imports: [CommonModule, RouterModule, UserNavbarComponent]
})
export class UserDashboardComponent implements OnInit {
  // User stats
  borrowedBooks: number = 3;
  maxBooksAllowed: number = 5;
  booksRead: number = 12;
  overdueBooks: number = 1;
  availableSlots: number = 2;
  
  // Data
  currentBorrowedBooks: Transaction[] = [];
  readBooks: Transaction[] = [];
  overdueBooksList: Transaction[] = [];
  availableBooks: Book[] = [];

  // Active section state
  activeSection: string = 'borrowed';

  constructor(
    private bookService: BookService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Load books
    this.bookService.getBooks().subscribe({
      next: (books: Book[]) => {
        this.availableBooks = books.filter(book => book.available && book.copies > 0).slice(0, 3);
      },
      error: (error: any) => {
        console.error('Error loading books:', error);
      }
    });

    // Load transactions
    this.transactionService.getTransactions().subscribe({
      next: (transactions: Transaction[]) => {
        // Current borrowed books (not returned)
        this.currentBorrowedBooks = transactions.filter(t => !t.returned);
        this.borrowedBooks = this.currentBorrowedBooks.length;
        
        // Read books (returned)
        this.readBooks = transactions.filter(t => t.returned);
        this.booksRead = this.readBooks.length;
        
        // Calculate available slots
        this.availableSlots = this.maxBooksAllowed - this.borrowedBooks;
        
        // Overdue books
        this.overdueBooksList = this.currentBorrowedBooks.filter(t => 
          this.isOverdue(t.dueDate)
        );
        this.overdueBooks = this.overdueBooksList.length;
      },
      error: (error: any) => {
        console.error('Error loading transactions:', error);
        // Load sample data for demonstration
        this.loadSampleData();
      }
    });
  }

  loadSampleData(): void {
    // Sample current borrowed books
    this.currentBorrowedBooks = [
      {
        id: 1,
        userId: 1,
        userName: 'Current User',
        bookId: 1,
        bookTitle: 'The Great Gatsby',
        borrowDate: '2024-03-01',
        dueDate: '2024-03-15',
        returned: false
      },
      {
        id: 2,
        userId: 1,
        userName: 'Current User',
        bookId: 2,
        bookTitle: 'To Kill a Mockingbird',
        borrowDate: '2024-03-05',
        dueDate: '2024-03-19',
        returned: false
      },
      {
        id: 3,
        userId: 1,
        userName: 'Current User',
        bookId: 3,
        bookTitle: 'Clean Code',
        borrowDate: '2024-03-10',
        dueDate: '2024-03-24',
        returned: false
      }
    ];
    
    // Sample read books
    this.readBooks = [
      {
        id: 4,
        userId: 1,
        userName: 'Current User',
        bookId: 4,
        bookTitle: 'The Design of Everyday Things',
        borrowDate: '2024-02-01',
        dueDate: '2024-02-15',
        returnDate: '2024-02-10',
        returned: true
      },
      {
        id: 5,
        userId: 1,
        userName: 'Current User',
        bookId: 5,
        bookTitle: 'Sapiens: A Brief History of Humankind',
        borrowDate: '2024-02-10',
        dueDate: '2024-02-24',
        returnDate: '2024-02-20',
        returned: true
      },
      {
        id: 6,
        userId: 1,
        userName: 'Current User',
        bookId: 6,
        bookTitle: '1984',
        borrowDate: '2024-01-15',
        dueDate: '2024-01-29',
        returnDate: '2024-01-25',
        returned: true
      }
    ];
    
    // Sample overdue books
    this.overdueBooksList = [
      {
        id: 7,
        userId: 1,
        userName: 'Current User',
        bookId: 7,
        bookTitle: 'The Lean Startup',
        borrowDate: '2024-02-20',
        dueDate: '2024-03-05',
        returned: false
      }
    ];

    // Sample available books
    this.availableBooks = [
      {
        id: 8,
        title: 'Atomic Habits',
        author: 'James Clear',
        type: 'Health',
        copies: 3,
        available: true,
        description: 'Tiny changes, remarkable results - an easy way to build good habits and break bad ones.',
        isbn: '9780735211292',
        publishedYear: 2018
      },
      {
        id: 9,
        title: 'The Art of War',
        author: 'Sun Tzu',
        type: 'Philosophy',
        copies: 5,
        available: true,
        description: 'An ancient Chinese military treatise dating from the Late Spring and Autumn Period.',
        isbn: '9781590302255',
        publishedYear: -500
      },
      {
        id: 10,
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        type: 'Science',
        copies: 2,
        available: true,
        description: 'A detailed exploration of the two systems that drive the way we think.',
        isbn: '9780374533557',
        publishedYear: 2011
      }
    ];
    
    // Update stats
    this.borrowedBooks = this.currentBorrowedBooks.length;
    this.booksRead = this.readBooks.length;
    this.availableSlots = this.maxBooksAllowed - this.borrowedBooks;
    this.overdueBooks = this.overdueBooksList.length;
  }

  isOverdue(dueDate: string): boolean {
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getDaysUntilDue(dueDate: string): number {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  renewBook(transaction: Transaction): void {
    console.log('Renewing book:', transaction.bookTitle);
    alert(`"${transaction.bookTitle}" has been renewed for 14 more days!`);
  }

  borrowBook(book: Book): void {
    if (book.available && book.copies > 0) {
      alert(`"${book.title}" has been added to your borrow list!`);
    }
  }

  setActiveSection(section: string): void {
    this.activeSection = section;
  }
}