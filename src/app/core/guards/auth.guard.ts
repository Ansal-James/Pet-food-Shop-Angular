import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const isLoggedIn = this.authService.isLoggedIn();
    const role = localStorage.getItem('role'); // 👈 get user role

    if (!isLoggedIn) {
      // not logged in at all
      this.showWarning(state.url);
      this.router.navigate(['/auth/login']);
      return false;
    }

    // ✅ Route protection based on role
    const url = state.url;

    // if trying to access admin pages but not admin
    if (url.startsWith('/admin') && role !== 'admin') {
      this.toastr.error('You are not authorized to access Admin pages');
      this.router.navigate(['/']);
      return false;
    }

    // if trying to access user pages but admin
    if (!url.startsWith('/admin') && role === 'admin') {
      this.toastr.warning('Admins cannot access user pages');
      this.router.navigate(['/admin/dashboard']);
      return false;
    }

    return true;
  }

  private showWarning(url: string) {
    if (url.includes('/cart')) {
      this.toastr.warning('Please login to view your cart', 'Access Denied', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
      });
    } else if (url.includes('/profile')) {
      this.toastr.warning('Please login to view your profile', 'Access Denied', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
      });
    } else {
      this.toastr.warning('Please login to continue', 'Access Denied', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
      });
    }
  }
}
