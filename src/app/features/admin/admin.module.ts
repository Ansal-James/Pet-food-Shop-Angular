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
import { EditProductModalComponent } from './edit-product-modal/edit-product-modal.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
import { ConfirmModalComponent } from './confirm-modal/confirm-modal.component';



@NgModule({
  declarations: [
    AdminDashboardComponent,
    ProductFormComponent,
    ProductListComponent,
    UserDetailsComponent,
    UserListComponent,
    EditProductModalComponent,
    AdminNavbarComponent,
    ConfirmModalComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    AuthModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule
  ]
})
export class AdminModule { }
