import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../../../models/book.model';
import { User } from '../../../models/user.model';
import { Transaction } from '../../../models/transaction.model';
import { BookService } from '../../../services/book.service';
import { UserService } from '../../../services/user.service';
import { TransactionService } from '../../../services/transaction.service';
import { AdminNavbarComponent } from '../shared/admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
  imports: [CommonModule, FormsModule, AdminNavbarComponent]
})
export class AdminDashboardComponent implements OnInit {
  // Active tab state
  activeTab: string = 'books';
  
  // Data arrays
  books: Book[] = [];
  users: User[] = [];
  transactions: Transaction[] = [];
  pendingReturns: any[] = [];
  
  // Filtered data arrays
  filteredBooks: Book[] = [];
  filteredUsers: User[] = [];
  filteredTransactions: Transaction[] = [];
  filteredReturns: any[] = [];
  
  // Search query
  searchQuery: string = '';
  
  // Modal states
  showBookModal: boolean = false;
  showExtendDateModal: boolean = false;
  showDetailsModal: boolean = false;
  
  // Form models
  currentBook: Book = {
    id: 0,
    title: '',
    author: '',
    type: '',
    copies: 1,
    available: true
  };
  
  isEditingBook: boolean = false;
  selectedItem: any = null;
  newDueDate: string = '';
  minDate: string = '';
  
  // Toast notification
  showToast: boolean = false;
  toastMessage: string = '';
  
  // Statistics
  newBooksThisWeek: number = 0;
  newUsersToday: number = 0;

  constructor(
    private bookService: BookService,
    private userService: UserService,
    private transactionService: TransactionService
  ) {
    // Set minimum date for date picker to today
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.loadData();
  }

  // Load all necessary data
  loadData(): void {
    this.loadBooks();
    this.loadUsers();
    this.loadTransactions();
    this.calculateStatistics();
  }

  // Load books from service
  loadBooks(): void {
    this.bookService.getBooks().subscribe({
      next: (books: Book[]) => {
        this.books = books;
        this.filteredBooks = [...this.books];
      },
      error: (error: any) => {
        console.error('Error loading books:', error);
        this.showNotification('Failed to load books');
      }
    });
  }

  // Load users from service
  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users;
        this.filteredUsers = [...this.users];
      },
      error: (error: any) => {
        console.error('Error loading users:', error);
        this.showNotification('Failed to load users');
      }
    });
  }

  // Load transactions from service
  loadTransactions(): void {
    this.transactionService.getTransactions().subscribe({
      next: (transactions: Transaction[]) => {
        this.transactions = transactions;
        this.filteredTransactions = [...this.transactions];
        this.calculatePendingReturns();
      },
      error: (error: any) => {
        console.error('Error loading transactions:', error);
        this.showNotification('Failed to load transactions');
      }
    });
  }

  // Calculate statistics for dashboard cards
  calculateStatistics(): void {
    // Calculate new books this week (mock data)
    this.newBooksThisWeek = Math.floor(Math.random() * 5) + 1;
    
    // Calculate new users today (mock data)
    this.newUsersToday = Math.floor(Math.random() * 3);
  }

  // Calculate pending returns from transactions
  calculatePendingReturns(): void {
    this.pendingReturns = this.transactions
      .filter(t => !t.returned)
      .map(t => {
        const dueDate = new Date(t.dueDate);
        const today = new Date();
        const daysLeft = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        
        return {
          ...t,
          overdue: daysLeft < 0,
          daysLeft: Math.abs(daysLeft),
          daysOverdue: daysLeft < 0 ? Math.abs(daysLeft) : 0
        };
      });
    
    this.filteredReturns = [...this.pendingReturns];
  }

  // Get count of ongoing transactions
  getOngoingTransactions(): number {
    return this.transactions.filter(t => !t.returned).length;
  }

  // Get count of overdue returns
  getOverdueReturns(): number {
    return this.pendingReturns.filter(r => r.overdue).length;
  }

  // Set the active tab
  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.onSearch(); // Reapply search filter when changing tabs
  }

  // Get search placeholder based on active tab
  getSearchPlaceholder(): string {
    switch (this.activeTab) {
      case 'books': return 'Search books...';
      case 'users': return 'Search users...';
      case 'transactions': return 'Search transactions...';
      case 'returns': return 'Search returns...';
      default: return 'Search...';
    }
  }

  // Handle search input
  onSearch(): void {
    const query = this.searchQuery.toLowerCase();
    
    switch (this.activeTab) {
      case 'books':
        this.filteredBooks = this.books.filter(book => 
          book.title.toLowerCase().includes(query) || 
          book.author.toLowerCase().includes(query) ||
          book.type.toLowerCase().includes(query)
        );
        break;
        
      case 'users':
        this.filteredUsers = this.users.filter(user => 
          user.name.toLowerCase().includes(query) || 
          user.email.toLowerCase().includes(query)
        );
        break;
        
      case 'transactions':
        this.filteredTransactions = this.transactions.filter(transaction => 
          transaction.userName.toLowerCase().includes(query) || 
          transaction.bookTitle.toLowerCase().includes(query)
        );
        break;
        
      case 'returns':
        this.filteredReturns = this.pendingReturns.filter(returnItem => 
          returnItem.userName.toLowerCase().includes(query) || 
          returnItem.bookTitle.toLowerCase().includes(query)
        );
        break;
    }
  }

  // Open add book modal
  openAddBookModal(): void {
    console.log('Opening add book modal');
    this.isEditingBook = false;
    this.currentBook = {
      id: 0,
      title: '',
      author: '',
      type: '',
      copies: 1,
      available: true
    };
    this.showBookModal = true;
    console.log('showBookModal:', this.showBookModal);
  }

  // Open edit book modal
  openEditBookModal(book: Book, event: Event): void {
    console.log('Opening edit book modal');
    event.stopPropagation();
    this.isEditingBook = true;
    this.currentBook = { ...book };
    this.showBookModal = true;
    console.log('showBookModal:', this.showBookModal);
  }

  // Save book (add or update)
  saveBook(): void {
    if (this.isEditingBook) {
      this.bookService.updateBook(this.currentBook).subscribe({
        next: () => {
          this.showNotification('Book updated successfully');
          this.loadBooks();
          this.closeModal();
        },
        error: (error: any) => {
          console.error('Error updating book:', error);
          this.showNotification('Failed to update book');
        }
      });
    } else {
      this.bookService.addBook(this.currentBook).subscribe({
        next: () => {
          this.showNotification('Book added successfully');
          this.loadBooks();
          this.closeModal();
        },
        error: (error: any) => {
          console.error('Error adding book:', error);
          this.showNotification('Failed to add book');
        }
      });
    }
  }

  // Delete book
  deleteBook(book: Book, event: Event): void {
    event.stopPropagation();
    
    if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
      this.bookService.deleteBook(book.id).subscribe({
        next: () => {
          this.showNotification('Book deleted successfully');
          this.loadBooks();
        },
        error: (error: any) => {
          console.error('Error deleting book:', error);
          this.showNotification('Failed to delete book');
        }
      });
    }
  }

  // Open book details
  openBookDetails(book: Book): void {
    this.selectedItem = book;
    this.showDetailsModal = true;
  }

  // Open user details
  openUserDetails(user: User): void {
    this.selectedItem = user;
    this.showDetailsModal = true;
  }

  // Mark transaction as returned
  markReturned(transaction: Transaction, event: Event): void {
    event.stopPropagation();
    
    this.transactionService.markAsReturned(transaction.id).subscribe({
      next: () => {
        this.showNotification('Book marked as returned');
        this.loadTransactions();
      },
      error: (error: any) => {
        console.error('Error marking as returned:', error);
        this.showNotification('Failed to mark as returned');
        this.loadTransactions();
      }
    });
  }

  // Notify user about return
  notifyUser(returnItem: any, event: Event): void {
    event.stopPropagation();
    this.showNotification(`Notification sent to ${returnItem.userName}`);
  }

  // Open extend date modal
  openExtendDateModal(returnItem: any, event: Event): void {
    event.stopPropagation();
    this.selectedItem = returnItem;
    this.newDueDate = '';
    this.showExtendDateModal = true;
  }

  // Extend due date
  extendDueDate(): void {
    if (this.newDueDate && this.selectedItem) {
      this.transactionService.extendDueDate(this.selectedItem.id, this.newDueDate).subscribe({
        next: () => {
          this.showNotification('Due date extended successfully');
          this.loadTransactions();
          this.closeModal();
        },
        error: (error: any) => {
          console.error('Error extending due date:', error);
          this.showNotification('Failed to extend due date');
        }
      });
    }
  }

  // Close all modals
  // Close all modals
  closeModal(event?: Event): void {
    console.log('Closing modals');
    // If event is provided, check if it's the backdrop click
    if (event && event.target !== event.currentTarget) {
      console.log('Clicked inside modal, not closing');
      return; // Don't close if clicking inside the modal
    }
    
    this.showBookModal = false;
    this.showExtendDateModal = false;
    this.showDetailsModal = false;
    this.selectedItem = null;
    this.isEditingBook = false;
    console.log('All modals closed');
  }

  // Show notification toast
  showNotification(message: string): void {
    this.toastMessage = message;
    this.showToast = true;
    
    // Auto hide after 3 seconds
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}