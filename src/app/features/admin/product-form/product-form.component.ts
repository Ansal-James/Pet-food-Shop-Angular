import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent {
  product = {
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
      // Save to localStorage (or API later)
      const products = JSON.parse(localStorage.getItem('products') || '[]');
      products.push({ ...this.product });
      localStorage.setItem('products', JSON.stringify(products));

      alert('✅ Product saved successfully!');
      this.resetForm(form);
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();
    this.product = {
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
