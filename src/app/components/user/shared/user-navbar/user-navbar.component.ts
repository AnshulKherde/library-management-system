import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-navbar',
  templateUrl: './user-navbar.component.html',
  styleUrls: ['./user-navbar.component.scss'],
  imports: [CommonModule, RouterModule]
})
export class UserNavbarComponent {
  isProfileDropdownOpen = false;

  constructor(private router: Router) {}

  toggleProfileDropdown(): void {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
  }

  logout(): void {
    // Perform logout actions here
    console.log('User logged out');
    
    // Clear any user data from localStorage/sessionStorage if needed
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('userToken');
    
    // Close the dropdown
    this.isProfileDropdownOpen = false;
    
    // Navigate to login page
    this.router.navigate(['/login']);
    
    // Show logout confirmation (optional)
    alert('You have been successfully logged out!');
  }
}