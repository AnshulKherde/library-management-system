import { Component } from '@angular/core';
import { AdminNavbarComponent } from '../shared/admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [AdminNavbarComponent],
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.scss'
})
export class ManageUsersComponent {
  // Component logic here
}