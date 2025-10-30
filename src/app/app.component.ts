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
    // Check if this is the first app load (after 'ng serve')
    const firstLoad = !sessionStorage.getItem('appLoaded');

    if (firstLoad) {
      // Mark app as loaded
      sessionStorage.setItem('appLoaded', 'true');

      // ✅ Clear previous login only once (on first app start)
      this.auth.logout();
    }

    // ✅ Always navigate to home
    if (this.router.url === '/' || this.router.url === '') {
      this.router.navigate(['/home']);
    }
  }
}
