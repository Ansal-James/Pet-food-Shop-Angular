import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service'; 
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  editMode = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData() {
    const userData = this.auth.getLoggedInUser();
    if (userData) {
      this.user = { ...userData };
    } else {
      this.router.navigate(['/auth/login']);
    }
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  saveProfile() {
    if (this.user) {
      this.auth.updateUser(this.user);
      this.editMode = false;
      alert('✅ Profile updated successfully!');
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
