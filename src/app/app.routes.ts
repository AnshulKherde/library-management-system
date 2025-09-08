import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  // Admin Routes
  { 
    path: 'admin', 
    loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  { 
    path: 'admin/dashboard', 
    loadComponent: () => import('./components/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  { 
    path: 'admin/manage-books', 
    loadComponent: () => import('./components/admin/manage-books/manage-books.component').then(m => m.ManageBooksComponent)
  },
  { 
    path: 'admin/manage-users', 
    loadComponent: () => import('./components/admin/manage-users/manage-users.component').then(m => m.ManageUsersComponent)
  },
  { 
    path: 'admin/transactions', 
    loadComponent: () => import('./components/admin/transactions/transactions.component').then(m => m.TransactionsComponent)
  },
  // User Routes
  { 
    path: 'user', 
    loadComponent: () => import('./components/user/user-dashboard/user-dashboard.component').then(m => m.UserDashboardComponent)
  },
  { 
    path: 'user/dashboard', 
    loadComponent: () => import('./components/user/user-dashboard/user-dashboard.component').then(m => m.UserDashboardComponent)
  },
  { 
    path: 'user/books', 
    loadComponent: () => import('./components/user/books/books.component').then(m => m.BooksComponent)
  },
  { 
    path: 'user/my-books', 
    loadComponent: () => import('./components/user/borrowed/borrowed.component').then(m => m.BorrowedComponent)
  },
  { 
    path: 'user/profile', 
    loadComponent: () => import('./components/user/profile/profile.component').then(m => m.ProfileComponent)
  },
  // Fallback route
  { path: '**', redirectTo: '/login' }
];