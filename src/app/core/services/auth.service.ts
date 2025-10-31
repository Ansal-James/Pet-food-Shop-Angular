import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'users';
  private tokenKey = 'authToken';
  private loggedUserKey = 'loggedUser'; // ✅ single consistent key
  private admin = {
    email: 'admin@mail.com',
    password: 'admin123'
  };
  constructor() {}
  signup(userData: User): boolean {
    const users: User[] = this.getAllUsers();

  // Prevent duplicate emails
    if (users.find(u => u.email === userData.email)) {
      return false;
  }
  userData.registeredDate = userData.registeredDate || new Date().toISOString();
  // ✅ Generate unique user ID
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id || 0)) + 1 : 1;
  const newUser = { ...userData, id: newId };
  users.push(newUser);
  localStorage.setItem(this.usersKey, JSON.stringify(users));
  return true;
}
  // 🔐 Login
  login(email: string, password: string): boolean {
    // ✅ Admin login (fixed)
    if (email === this.admin.email && password === this.admin.password) {
      const token = 'admin-token-' + new Date().getTime();
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem('role', 'admin');
      localStorage.setItem(this.loggedUserKey, JSON.stringify({ email, role: 'admin' }));
      return true;
  }
  // ✅ User login (your existing logic)
  const users: User[] = this.getAllUsers();
  const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const token = 'token-' + new Date().getTime();
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem('role', 'user');
      localStorage.setItem(this.loggedUserKey, JSON.stringify(user));
      return true;
    }
    return false;
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }
  // 🚪 Logout
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('role');
    localStorage.removeItem(this.loggedUserKey);
  }

  // ✅ Check Login Status
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }

  // 🧍‍♂️ Get Current User
  getLoggedInUser(): User | null {
    const user = localStorage.getItem(this.loggedUserKey);
    return user ? JSON.parse(user) : null;
  }

  // 🧾 Update user profile
  updateUser(updatedUser: User) {
    localStorage.setItem(this.loggedUserKey, JSON.stringify(updatedUser));

    const users = this.getAllUsers();
    const index = users.findIndex(u => u.email === updatedUser.email);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem(this.usersKey, JSON.stringify(users));
    }
  }

  // 🔑 Reset Password
  resetPassword(email: string, newPassword: string): boolean {
    const users = this.getAllUsers();
    const index = users.findIndex(u => u.email === email);
    if (index !== -1) {
      users[index].password = newPassword;
      localStorage.setItem(this.usersKey, JSON.stringify(users));
      return true;
    }
    return false;
  }

  // 📦 Get All Users
  getAllUsers(): User[] {
    return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
  }
}
