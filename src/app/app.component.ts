import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'pets-food-shop';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // ✅ Check if this is the first app load (after 'ng serve' or browser restart)
    const firstLoad = !sessionStorage.getItem('appLoaded');

    if (firstLoad) {
      sessionStorage.setItem('appLoaded', 'true');
      // Only clear login ONCE, not on every refresh
      this.auth.logout();
      // Redirect to home
      this.router.navigate(['/home']);
      return;
    }

    // ✅ On normal refresh, keep user/admin logged in
    const isLoggedIn = this.auth.isLoggedIn();
    const role = localStorage.getItem('role');

    if (isLoggedIn) {
      if (role === 'admin') {
        // Stay on admin dashboard if already there
        if (!this.router.url.startsWith('/admin')) {
          this.router.navigate(['/admin/dashboard']);
        }
      } else if (role === 'user') {
        // Stay on home or user routes
        if (this.router.url === '/' || this.router.url === '') {
          this.router.navigate(['/home']);
        }
      }
    } else {
      // If not logged in, always show home page
      if (this.router.url === '/' || this.router.url === '') {
        this.router.navigate(['/home']);
      }
    }
  }
}
