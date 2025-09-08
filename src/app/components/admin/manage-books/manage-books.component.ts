import { Component } from '@angular/core';
import { AdminNavbarComponent } from '../shared/admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-manage-books',
  standalone: true,
  imports: [AdminNavbarComponent],
  templateUrl: './manage-books.component.html',
  styleUrl: './manage-books.component.scss'
})
export class ManageBooksComponent {
  // Component logic here
}