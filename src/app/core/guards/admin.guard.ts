import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) {}

  canActivate(): boolean {
    const isLoggedIn = this.authService.isLoggedIn();
    const role = localStorage.getItem('role');

    if (isLoggedIn && role === 'admin') {
      return true;
    }

    this.toastr.error('You are not authorized to access this page');
    this.router.navigate(['/']);
    return false;
  }
}

