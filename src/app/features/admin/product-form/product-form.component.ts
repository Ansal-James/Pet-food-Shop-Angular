import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent {
  constructor(private toastr: ToastrService) {}

  product = {
    id: 0,
    name: '',
    image: '',
    category: '',
    brand: '',
    weight: '',
    price: null,
    stock: null,
    sku: '',
    rating: null,
    description: ''
  };

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.product.image = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      const products = JSON.parse(localStorage.getItem('products') || '[]');

      // ✅ Generate unique ID for each product
      this.product.id = Date.now();

      products.push({ ...this.product });
      localStorage.setItem('products', JSON.stringify(products));

      // ✅ Success toast instead of alert
      this.toastr.success('✅ Product saved successfully!', 'Success', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
        toastClass: 'toast-success-green ngx-toastr', // ✅ use your green style
      });

      this.resetForm(form);
    } else {
      // ⚠️ Warning toast for incomplete form
      this.toastr.warning('Please fill all required fields.', 'Form Incomplete', {
        timeOut: 3000,
        positionClass: 'toast-bottom-right',
      });
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();
    this.product = {
      id: 0,
      name: '',
      image: '',
      category: '',
      brand: '',
      weight: '',
      price: null,
      stock: null,
      sku: '',
      rating: null,
      description: ''
    };
  }
}
