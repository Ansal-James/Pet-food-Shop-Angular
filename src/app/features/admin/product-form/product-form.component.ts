import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/admin.service';
import { Product } from 'src/app/core/models/product.model';
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent implements OnInit {
  product: Product = { id: 0, name: '', category: '', price: 0, image: '',
     description: '', stock: 0, weight: '', brand: '', sku: '',rating: 0 };
  
  isEdit = false;

  constructor(
    private admin: AdminService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const existing = this.admin.getProductById(+id);
      if (existing) {
        this.product = existing;
        this.isEdit = true;
      }
    }
  }

  saveProduct() {
    if (this.isEdit) {
      this.admin.updateProduct(this.product.id, this.product);
    } else {
      this.admin.addProduct(this.product);
    }
    this.router.navigate(['/admin/products']);
  }
}
