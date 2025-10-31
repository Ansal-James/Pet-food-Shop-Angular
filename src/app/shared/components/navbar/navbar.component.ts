import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router, private toastr: ToastrService) {}
  cartItemCount: number = 1;
  get isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/pages/home']);
  }
   goToCart() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/cart']);
    } else {
      this.toastr.warning('Please login to view !', 'Access Denied', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
      });
      this.router.navigate(['/auth/login']);
    }
  }
viewProfile() {
  if (this.auth.isLoggedIn()) {
    this.router.navigate(['/pages/profile']);
  } else {
    this.toastr.warning('Please login to view your profile', 'Access Denied', {
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
    });
    this.router.navigate(['/auth/login']);
  }
}
}
