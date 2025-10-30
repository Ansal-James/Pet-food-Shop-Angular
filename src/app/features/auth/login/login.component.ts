import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  successMessage = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields.';
      setTimeout(() => (this.errorMessage = ''), 1000);
      return;
    }

    const loginSuccess = this.auth.login(this.email, this.password);

    if (loginSuccess) {
      this.successMessage = 'Login successful! Redirecting...';

      setTimeout(() => {
        // ✅ Check role from AuthService or localStorage
        const role = localStorage.getItem('role');
        if (role === 'admin') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/pages/home']);
        }
      }, 1500);
    } else {
      this.errorMessage = 'Invalid email or password.';
    }
  }
}
