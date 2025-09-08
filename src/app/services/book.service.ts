import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private books: Book[] = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      type: 'Fiction',
      copies: 3,
      available: true,
      description: 'A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.',
      isbn: '9780743273565',
      publishedYear: 1925
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      type: 'Fiction',
      copies: 2,
      available: true,
      description: 'A gripping tale of racial injustice and childhood innocence in the American South.',
      isbn: '9780061120084',
      publishedYear: 1960
    },
    {
      id: 3,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      type: 'Technology',
      copies: 1,
      available: true,
      description: 'A handbook of agile software craftsmanship, teaching programmers how to write clean, maintainable code.',
      isbn: '9780132350884',
      publishedYear: 2008
    },
    {
      id: 4,
      title: 'The Design of Everyday Things',
      author: 'Don Norman',
      type: 'Design',
      copies: 4,
      available: true,
      description: 'An exploration of how design affects our daily interactions with objects and systems.',
      isbn: '9780465050659',
      publishedYear: 1988
    },
    {
      id: 5,
      title: 'Sapiens: A Brief History of Humankind',
      author: 'Yuval Noah Harari',
      type: 'History',
      copies: 0,
      available: false,
      description: 'A groundbreaking narrative of humanity\'s creation and evolution that explores the ways in which biology and history have defined us.',
      isbn: '9780062316097',
      publishedYear: 2014
    },
    {
      id: 6,
      title: '1984',
      author: 'George Orwell',
      type: 'Fiction',
      copies: 2,
      available: true,
      description: 'A dystopian novel about totalitarianism and surveillance in a future society.',
      isbn: '9780451524935',
      publishedYear: 1949
    },
    {
      id: 7,
      title: 'The Lean Startup',
      author: 'Eric Ries',
      type: 'Business',
      copies: 3,
      available: true,
      description: 'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.',
      isbn: '9780307887894',
      publishedYear: 2011
    },
    {
      id: 8,
      title: 'Atomic Habits',
      author: 'James Clear',
      type: 'Health',
      copies: 0,
      available: false,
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
      title: 'Calculus Made Easy',
      author: 'Silvanus P. Thompson',
      type: 'Mathematics',
      copies: 1,
      available: true,
      description: 'A classic introductory text to calculus, making complex mathematical concepts accessible.',
      isbn: '9780312185480',
      publishedYear: 1910
    },
    {
      id: 11,
      title: 'The Story of Art',
      author: 'E.H. Gombrich',
      type: 'Art',
      copies: 2,
      available: true,
      description: 'A comprehensive history of art from ancient times to the modern era.',
      isbn: '9780714832470',
      publishedYear: 1950
    },
    {
      id: 12,
      title: 'On the Road',
      author: 'Jack Kerouac',
      type: 'Literature',
      copies: 0,
      available: false,
      description: 'A novel based on the travels of Kerouac and his friends across America.',
      isbn: '9780140283297',
      publishedYear: 1957
    },
    {
      id: 13,
      title: 'The Hitchhiker\'s Guide to the Galaxy',
      author: 'Douglas Adams',
      type: 'Fiction',
      copies: 4,
      available: true,
      description: 'A comic science fiction series that follows the misadventures of the last surviving man.',
      isbn: '9780345391803',
      publishedYear: 1979
    },
    {
      id: 14,
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      type: 'Science',
      copies: 2,
      available: true,
      description: 'A detailed exploration of the two systems that drive the way we think.',
      isbn: '9780374533557',
      publishedYear: 2011
    },
    {
      id: 15,
      title: 'The Lord of the Rings',
      author: 'J.R.R. Tolkien',
      type: 'Fiction',
      copies: 3,
      available: true,
      description: 'An epic high fantasy novel and one of the best-selling books ever written.',
      isbn: '9780544003415',
      publishedYear: 1954
    },
    {
      id: 16,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      type: 'Literature',
      copies: 0,
      available: false,
      description: 'A romantic novel of manners that depicts the emotional development of protagonist Elizabeth Bennet.',
      isbn: '9780141439518',
      publishedYear: 1813
    }
  ];

  getBooks(): Observable<Book[]> {
    return of(this.books);
  }

  getBook(id: number): Observable<Book | undefined> {
    const book = this.books.find(b => b.id === id);
    return of(book);
  }

  addBook(book: Book): Observable<Book> {
    const newBook = {
      ...book,
      id: this.generateId()
    };
    this.books.push(newBook);
    return of(newBook);
  }

  updateBook(book: Book): Observable<Book> {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      this.books[index] = book;
    }
    return of(book);
  }

  deleteBook(id: number): Observable<boolean> {
    const index = this.books.findIndex(b => b.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      return of(true);
    }
    return of(false);
  }

  private generateId(): number {
    return Math.max(...this.books.map(b => b.id), 0) + 1;
  }
}