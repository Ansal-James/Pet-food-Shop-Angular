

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

    if (!isLoggedIn) {
      // ✅ Check if user was trying to access the cart or profile
      const targetUrl = state.url;

      if (targetUrl.includes('/cart')) {
        this.toastr.warning('Please login to view your cart', 'Access Denied', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
        });
      } else if (targetUrl.includes('/profile')) {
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

      this.router.navigate(['/auth/login']);
      return false;
    }

    return true;
  }
}


  // canActivate(
  //   route: ActivatedRouteSnapshot,
  //   state: RouterStateSnapshot
  // ): boolean | UrlTree {
  //   if (this.authService.isAuthenticated()) {
  //     return true;
  //   } else {
  //     alert('Please login to access this page.');
  //     return this.router.createUrlTree(['/auth/login']);
  //   }
  // }


