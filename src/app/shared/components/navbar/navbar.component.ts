import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cart } from 'src/app/core/services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  cartItemCount: number = 0;
  private cartSub?: Subscription;

  constructor(
    public auth: AuthService,
    private router: Router,
    private toastr: ToastrService,
    private cartService: Cart
  ) {}

  ngOnInit(): void {
    // ✅ Subscribe to cart updates
    this.cartSub = this.cartService.cart$.subscribe(items => {
      this.cartItemCount = items.reduce((acc, item) => acc + (item.quantity || 1), 0);
    });
  }

  ngOnDestroy(): void {
    // ✅ Avoid memory leaks
    this.cartSub?.unsubscribe();
  }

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
