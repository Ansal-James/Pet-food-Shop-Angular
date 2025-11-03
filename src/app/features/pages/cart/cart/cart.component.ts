import { Component, inject, OnInit, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { Cart } from 'src/app/core/services/cart.service';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(Cart);
  private router = inject(Router);
  private zone = inject(NgZone); // 👈 key change

  product?: Product;
  cartItems: any[] = [];
  totalPrice: number = 0;
  totalCount: number = 0;

ngOnInit(): void {
  this.cartService.cart$.subscribe(items => {
    this.cartItems = items;
    this.totalCount = items.reduce((acc, item) => acc + (item.quantity || 1), 0);
    this.totalPrice = items.reduce(
      (acc, item) => acc + (Number(item.price) || 0) * Number(item.quantity || 1),
      0
    );
  });

  this.cartService.reloadCart();
}



  increaseQuantity(item: any) {
    item.quantity++;
    this.cartService.updateCartitem(item);
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.cartService.updateCartitem(item);
    } else {
      // 👇 safer: stop at 1 instead of removing automatically
      item.quantity = 1;
      this.cartService.updateCartitem(item);
    }
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
  }

  clearCart() {
    this.cartService.clearCart();
  }
}
