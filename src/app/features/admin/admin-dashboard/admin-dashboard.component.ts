import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';
import { Product } from 'src/app/core/models/product.model';
import { User } from 'src/app/core/models/user.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  totalProducts = 0;
  totalUsers = 0;
  recentProducts: Product[] = [];
  recentUsers: User[] = [];

  constructor(private admin: AdminService) {}

  ngOnInit() {
    const allProducts = this.admin.getAllProducts();
    const allUsers = this.admin.getAllUsers();

    this.totalProducts = allProducts.length;
    this.totalUsers = allUsers.length;

    this.recentProducts = allProducts.slice(-5).reverse();
    this.recentUsers = allUsers.slice(-5).reverse();
  }

}

