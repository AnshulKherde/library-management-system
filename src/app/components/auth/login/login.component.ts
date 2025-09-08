import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  loading = false;
  isAdminLogin = false;

  // Demo credentials (completely hidden, only in code)
  private readonly demoCredentials = {
    user: {
      email: 'user@library.com',
      password: 'password123'
    },
    admin: {
      email: 'admin@library.com',
      password: 'password123'
    }
  };

  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() { return this.loginForm.controls as any; }

  setAdminLogin() {
    this.isAdminLogin = true;
  }

  setUserLogin() {
    this.isAdminLogin = false;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    
    const email = this.loginForm.value.email;
    const password = this.loginForm.value.password;
    
    // Check against demo credentials
    if (this.isAdminLogin) {
      if (email === this.demoCredentials.admin.email && password === this.demoCredentials.admin.password) {
        // Successful admin login
        setTimeout(() => {
          this.router.navigate(['/admin']);
          this.loading = false;
        }, 1500);
      } else {
        // Failed login
        setTimeout(() => {
          alert('Invalid admin credentials. Please try again.');
          this.loading = false;
        }, 1500);
      }
    } else {
      if (email === this.demoCredentials.user.email && password === this.demoCredentials.user.password) {
        // Successful user login
        setTimeout(() => {
          alert('User login successful! Welcome to Library Hub.');
          this.router.navigate(['/user']);
          this.loading = false;
        }, 1500);
      } else {
        // Failed login
        setTimeout(() => {
          alert('Invalid user credentials. Please try again.');
          this.loading = false;
        }, 1500);
      }
    }
  }
}