import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { User } from 'src/app/core/models/user.model';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: User = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    
  };

  confirmPassword: string = '';
  acceptedTerms: boolean = false;
  showPassword: boolean = false;
  signupMessage: string = '';
  isSuccess: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSignup(form: NgForm) {
    // Stop if the form is invalid
    if (form.invalid) {
      this.signupMessage = 'Please fill all required fields correctly.';
      this.isSuccess = false;
      return;
    }

    // Check password match
    if (this.user.password !== this.confirmPassword) {
      this.signupMessage = 'Passwords do not match.';
      this.isSuccess = false;
      return;
    }

    // Check if terms are accepted
    if (!this.acceptedTerms) {
      this.signupMessage = 'You must agree to the Terms and Privacy Policy.';
      this.isSuccess = false;
      return;
    }

    // Save user
    this.user.registeredDate = new Date().toISOString();
    const isRegistered = this.authService.signup(this.user);
    

    if (isRegistered) {
      this.signupMessage = '🎉 Account created successfully! Redirecting to login...';
      this.isSuccess = true;

      setTimeout(() => {
        this.router.navigate(['/auth/login']);
      }, 2000);
    } else {
      this.signupMessage = '⚠️ This email is already registered.';
      this.isSuccess = false;
    }
  }
}
