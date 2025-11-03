import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';
import { MatDialog } from '@angular/material/dialog';
import { EditProductModalComponent } from '../edit-product-modal/edit-product-modal.component';
import { ToastrService } from 'ngx-toastr';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component'; 

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  private router = inject(Router);
  private productService = inject(ProductService);
  private dialog = inject(MatDialog);
  private toastr = inject(ToastrService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = ['All'];
  selectedCategory: string = 'All';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    const storedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    this.products = storedProducts;
    this.extractCategories();
    this.applyFilter();
  }

  extractCategories() {
    const uniqueCategories = new Set(this.products.map((p) => p.category));
    this.categories = ['All', ...uniqueCategories];
  }

  applyFilter() {
    if (this.selectedCategory === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(
        (p) => p.category === this.selectedCategory
      );
    }
  }

  // ✅ Edit modal with success toast
  editProduct(id: number) {
    const product = this.products.find((p) => p.id === id);
    if (!product) return;

    const dialogRef = this.dialog.open(EditProductModalComponent, {
      width: '600px',
      data: { ...product },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const index = this.products.findIndex((p) => p.id === id);
        this.products[index] = result;

        localStorage.setItem('products', JSON.stringify(this.products));
        this.applyFilter();

        this.toastr.success('✅ Product updated successfully!', 'Updated', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          toastClass: 'toast-success-green ngx-toastr',
        });
      }
    });
  }

  // ✅ Delete product with confirmation modal and success toast
  deleteProduct(id: number) {
    const product = this.products.find((p) => p.id === id);
    if (!product) return;

    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete "${product.name}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.products = this.products.filter((p) => p.id !== id);
        localStorage.setItem('products', JSON.stringify(this.products));
        this.applyFilter();

        this.toastr.success('✅ Product deleted successfully!', 'Deleted', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          toastClass: 'toast-success-green ngx-toastr',
        });
      }
    });
  }
}
