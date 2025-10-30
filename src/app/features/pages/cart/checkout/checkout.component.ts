import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Product } from 'src/app/core/models/product.model';
import { Cart } from 'src/app/core/services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: Product[] = [];
  totalAmount: number = 0;
  checkoutData = {
    name: '',
    address: '',
    payment: ''
  };

  constructor(private cartService: Cart, private router: Router) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }

  placeOrder() {
    if (!this.checkoutData.name || !this.checkoutData.address || !this.checkoutData.payment) {
      alert('Please fill all fields before placing the order!');
      return;
    }

    // In a real app, this would go to backend API
    alert(`🎉 Order placed successfully for ₹${this.totalAmount}!`);
    this.cartService.clearCart();
    this.router.navigate(['/pages/home']);
  }
}
