// src/app/core/core.module.ts
import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { ProductListComponent } from '../features/admin/product-list/product-list.component';
import { ProductFormComponent } from '../features/admin/product-form/product-form.component';
import { UserListComponent } from '../features/admin/user-list/user-list.component';
import { UserDetailsComponent } from '../features/admin/user-details/user-details.component';

@NgModule({
  imports: [CommonModule],
  declarations: [
    // ProductListComponent,
    // ProductFormComponent,
    // UserListComponent,
    // UserDetailsComponent
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule already loaded. Import only in AppModule');
    }
  }
}
