import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { Cart } from 'src/app/core/services/cart.service';
import { ProductService } from 'src/app/core/services/product.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css']
})
export class DetailComponent {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private cartService = inject(Cart);
  constructor(
  private auth: AuthService,
  private router: Router,
  private toastr: ToastrService
) {}
  product?: Product;
  quantity: number = 1;
  isWishlisted: boolean = false;
  showNotification: boolean = false;
  notificationMessage: string = '';
  features: string[] = [
    'High-Quality Ingredients',
    'Balanced Nutrition Formula',
    'Trusted Brand for Pets',
    'Suitable for All Breeds',
    'Recommended by Vets'
  ];
  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    console.log("DetailComponent loaded for id:", id);
    this.product = this.productService.getProductsById(id);
  }
  increaseQty() {
    if (this.quantity < (this.product?.stock || 1)) {
      this.quantity++;
    }
  }
  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
addToCart() {
  // 🧭 Check if user is logged in
  if (!this.auth.isLoggedIn()) {
    this.toastr.warning('Please login to add items to your cart', 'Access Denied', {
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
    });
    this.router.navigate(['/auth/login']);
    return;
  }

  // 🛒 Continue only if product exists
  if (!this.product) return;
    const cartItem = {
      ...this.product,
      // selectedSize: this.selectedSize,
      // selectedColor: this.selectedColor,
      quantity: this.quantity,
  };
  // ✅ Add to cart
  this.cartService.addItemToCart(cartItem);

  // 🎉 Show success toast instead of alert
  this.toastr.success(`${this.product.name} (x${this.quantity}) added to cart!`, 'Added', {
    timeOut: 2000,
    positionClass: 'toast-bottom-right',
  });
}
  buyNow() {
    this.showMessage('Proceeding to checkout...');
  }

  toggleWishlist() {
    this.isWishlisted = !this.isWishlisted;
    this.showMessage(this.isWishlisted ? 'Added to wishlist!' : 'Removed from wishlist!');
  }

  private showMessage(msg: string) {
    this.notificationMessage = msg;
    this.showNotification = true;
    setTimeout(() => (this.showNotification = false), 2000);
  }
}

