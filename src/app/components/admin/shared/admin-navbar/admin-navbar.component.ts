import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-navbar.component.html',
  styleUrl: './admin-navbar.component.scss'
})
export class AdminNavbarComponent {
  showDropdown = false;

  constructor(private router: Router) {}

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  viewProfile() {
    this.showDropdown = false;
    alert('Profile view would open here');
  }

  logout() {
    this.showDropdown = false;
    if(confirm('Are you sure you want to logout?')) {
      alert('Logout successful!');
      this.router.navigate(['/login']);
    }
  }
}