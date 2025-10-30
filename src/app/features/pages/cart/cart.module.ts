import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from 'src/app/shared/shared.module';
import { RouterModule } from '@angular/router';
import { CartRoutingModule } from './cart-routing.module';
import { ProductsRoutingModule } from '../../products/products-routing.module';
import { CheckoutComponent } from './checkout/checkout.component';
import { CartComponent } from './cart/cart.component';
import { FormsModule } from '@angular/forms';
import { PagesRoutingModule } from '../pages-routing.module';



@NgModule({
  declarations: [
    CheckoutComponent,
    CartComponent
  ],
  imports: [
    CommonModule,
    // ProductsRoutingModule,
    SharedModule,
    // RouterModule,
    CartRoutingModule,
    FormsModule,
    // PagesRoutingModule

  ]
})
export class CartModule { }
