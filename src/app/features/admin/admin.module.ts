import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { AuthModule } from '../auth/auth.module';
import { FormsModule } from '@angular/forms';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { UserDetailsComponent } from './user-details/user-details.component';
import { UserListComponent } from './user-list/user-list.component';



@NgModule({
  declarations: [
    AdminDashboardComponent,
    ProductFormComponent,
    ProductListComponent,
    UserDetailsComponent,
    UserListComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    AuthModule,
    FormsModule
  ]
})
export class AdminModule { }
