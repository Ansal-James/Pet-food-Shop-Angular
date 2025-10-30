import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { User } from '../models/user.model';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private productsKey = 'products';
  private usersKey = 'users';
 

  // --- Products ---
  getAllProducts(): Product[] {
    return JSON.parse(localStorage.getItem(this.productsKey) || '[]');
  }



  getProductById(id: number): Product | undefined {
    const products = this.getAllProducts();
    return products.find((p) => p.id === id);
  }

  addProduct(product: Product) {
    const products = this.getAllProducts();
    product.id = Date.now();
    products.push(product);
    localStorage.setItem(this.productsKey, JSON.stringify(products));
  }

  updateProduct(id: number, updated: Product) {
    const products = this.getAllProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index > -1) {
      products[index] = updated;
      localStorage.setItem(this.productsKey, JSON.stringify(products));
    }
  }

  deleteProduct(id: number) {
    let products = this.getAllProducts();
    products = products.filter((p) => p.id !== id);
    localStorage.setItem(this.productsKey, JSON.stringify(products));
  }

  // --- Users ---
  getAllUsers(): User[] {
    return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
  }

  getUserById(id: number): User | undefined {
    const users = this.getAllUsers();
    return users.find((u) => u.id === id);
  }
  deleteUser(id: number) {
    let users = this.getAllUsers();
    users = users.filter((u) => u.id !== id);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }
}
