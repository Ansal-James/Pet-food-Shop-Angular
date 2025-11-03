import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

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

  constructor(private cartService: Cart, private router: Router, private toastr: ToastrService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }

placeOrder() {
  if (!this.checkoutData.name || !this.checkoutData.address || !this.checkoutData.payment) {
    this.toastr.warning('Please fill all fields before placing the order!', 'Incomplete Details', {
      timeOut: 3000,
      positionClass: 'toast-top-center',
    });
    return;
  }else {
      this.toastr.success(`🎉 Order placed successfully for ₹${this.totalAmount}!`, 'Order Successful', {
      timeOut: 3000,
      positionClass: 'toast-top-center',
      toastClass: 'toast-success-green ngx-toastr', 
    });
  }

  this.cartService.clearCart();
  this.router.navigate(['/pages/home']);
}

}
