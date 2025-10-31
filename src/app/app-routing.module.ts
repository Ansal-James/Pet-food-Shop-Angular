import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/pages/home/home.component';
import { AdminGuard } from './core/guards/admin.guard';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  { path: 'home', component: HomeComponent },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'products',
    loadChildren: () =>
      import('./features/products/products.module').then(m => m.ProductsModule)
  },
  {
    path: 'cart',
    loadChildren: () =>
      import('./features/pages/cart/cart.module').then(m => m.CartModule)
  },
  {
    path: 'pages',
    loadChildren: () =>
      import('./features/pages/pages.module').then(m => m.PagesModule)
  },
{
  path: 'admin',
  canActivate: [AdminGuard],
  loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule)
},
  // Wildcard route
  { path: '**', redirectTo: 'home' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
