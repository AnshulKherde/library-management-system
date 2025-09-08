import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserNavbarComponent } from '../shared/user-navbar/user-navbar.component';

@Component({
  selector: 'app-borrowed',
  templateUrl: './borrowed.component.html',
  styleUrls: ['./borrowed.component.scss'],
  imports: [CommonModule, UserNavbarComponent]
})
export class BorrowedComponent {
  // Borrowed books logic will go here
}