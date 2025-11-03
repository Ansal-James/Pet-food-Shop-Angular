import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cartSubject = new BehaviorSubject<any[]>(this.getCartItems());
  cart$ = this.cartSubject.asObservable();

  //  AuthService ("loggedUser")
  getCartKey() {
    const user = JSON.parse(localStorage.getItem('loggedUser') || 'null');
    return user ? `cart_${user.email}` : `cart_guest`;
  }

  // Get cart items for that specific user
  getCartItems(): any[] {
    const cartKey = this.getCartKey();
    return JSON.parse(localStorage.getItem(cartKey) || '[]');
  }

  //  Add item
  addItemToCart(item: Product) {
    const cartKey = this.getCartKey();
    const cart = this.getCartItems();
    const existingItem = cart.find(i => i.id === item.id);

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    this.cartSubject.next([...cart]); // ✅ emit new array
  }

  //  Remove item
  removeItem(itemId: number) {
    const cartKey = this.getCartKey();
    let cart = this.getCartItems();
    cart = cart.filter(i => i.id !== itemId);
    localStorage.setItem(cartKey, JSON.stringify(cart));
    this.cartSubject.next([...cart]); // ✅ new array
  }

  //  Update item
  updateCartitem(item: any) {
    const cartKey = this.getCartKey();
    const cart = this.getCartItems();
    const index = cart.findIndex(i => i.id === item.id);
    if (index !== -1) {
      cart[index] = { ...item }; // ✅ new object
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    this.cartSubject.next([...cart]); // ✅ new array reference
  }

  // Reload correct user cart
  reloadCart() {
    const items = this.getCartItems();
    this.cartSubject.next([...items]); // ✅ make sure it’s new
  }

  // Clear only current user's cart
  clearCart(resetStorage = false) {
    const cartKey = this.getCartKey();
    if (resetStorage) {
      localStorage.removeItem(cartKey);
    } else {
      localStorage.setItem(cartKey, JSON.stringify([]));
    }
    this.cartSubject.next([]); // ✅ fine as is
  }

  // Total item count
  getcount(): number {
    return this.getCartItems().reduce(
      (acc, item) => acc + (item.quantity || 1),
      0
    );
  }

  // Total price
  getPrice(): number {
    return this.getCartItems().reduce(
      (acc, item) =>
        acc + (Number(item.price) || 0) * Number(item.quantity || 1),
      0
    );
  }
}
