import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  products!: Product[];
  page: number = 1;
  itemsPerPage: number = 12;
  selectedCategory: string = 'All';

  // 🐾 Map slugs to category names (must match product.category exactly)
  categoryMap: Record<string, string> = {
    'dog-food': 'Dog Food',
    'cat-food': 'Cat Food',
    'bird-food': 'Bird Food',
    'fish-food': 'Fish Food'
  };
 

  ngOnInit() {
    this.loadProducts();

    // Subscribe to route changes
    this.route.paramMap.subscribe(params => {
      const categorySlug = params.get('category');
      if (categorySlug) {
        this.selectedCategory = this.categoryMap[categorySlug] || 'All';
      } else {
        this.selectedCategory = 'All';
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /** ✅ Load products from localStorage (fallback to ProductService if empty) */
  loadProducts() {
    const storedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    if (storedProducts.length > 0) {
      this.products = storedProducts;
    } else {
      // fallback — if nothing in localStorage
      this.products = this.productService.getProducts();
      localStorage.setItem('products', JSON.stringify(this.products));
    }
  }

  viewDetails(id: number): void {
      console.log("Navigating to product:", id);
    this.router.navigate(['/products', id]);
  }

  addToCart(product: Product): void {
    console.log('Added to cart:', product);
    alert(`${product.name} added to cart!`);
  }

  getStockStatus(stock: number): string {
    if (stock > 20) return 'In Stock';
    if (stock > 10) return 'Limited Stock';
    if (stock > 0) return 'Low Stock';
    return 'Out of Stock';
  }

  getStockClass(stock: number): string {
    if (stock > 20) return 'stock-high';
    if (stock > 10) return 'stock-medium';
    if (stock > 0) return 'stock-low';
    return 'stock-out';
  }

  /** ✅ Filter products by selected category */
  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'All') return this.products;
    return this.products.filter(
      p => p.category.toLowerCase() === this.selectedCategory.toLowerCase()
    );
  }
}
