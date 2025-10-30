import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email: string = '';
  message: string = '';
  isSuccess = false;

  constructor(private authService: AuthService, private router: Router) {}

  onReset() {
    if (!this.email.trim()) {
      this.message = 'Please enter your email.';
      this.isSuccess = false;
      return;
    }

    const users = this.authService.getAllUsers();
    const user = users.find((u: any) => u.email === this.email);

    if (user) {
      this.message = '✅ Reset link sent to your email!';
      this.isSuccess = true;

      setTimeout(() => {
        this.router.navigate(['/auth/login']);
      }, 2000);
    } else {
      this.message = '⚠️ Email not found. Please try again.';
      this.isSuccess = false;
    }
  }
}
