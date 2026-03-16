import { Routes } from '@angular/router';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { LoginComponent } from './features/auth/login/login.component';
import { MyOrdersComponent } from './features/orders/my-orders/my-orders.component';
import { CartComponent } from './features/cart/cart/cart.component';
import { ProductDetailsComponent } from './features/products/product-details/product-details.component';
import { ProductListComponent } from './features/products/product-list/product-list.component';
import { authGuard } from './core/guards/auth.guard';
import { CheckoutComponent } from './features/checkout/checkout/checkout.component';
import { MaincategoryComponent } from './features/admin/maincategory/maincategory.component';
import { CategoriesComponent } from './features/admin/categories/categories.component';
import { ProductsComponent } from './features/admin/products/products.component';
import { AllOrdersComponent } from './features/admin/all-orders/all-orders.component';
import { UserComponent } from './features/admin/user/user.component';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },

{ path: 'products', component: ProductListComponent },

{ path: 'product/:id', component: ProductDetailsComponent },

{ path: 'cart', component: CartComponent,canActivate:[authGuard]},
{ path: 'checkout', component: CheckoutComponent,canActivate:[authGuard]},

{
path:"my-orders",
component:MyOrdersComponent,
canActivate:[authGuard]
},

{ path: 'login', component: LoginComponent },

{ path: 'register', component: RegisterComponent },

{
  path: 'dashboard',
  component: DashboardComponent,
  children: [

    { path: 'users', component: UserComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'categories', component: CategoriesComponent },
    { path: 'main-categories', component: MaincategoryComponent },
    { path: 'orders', component: AllOrdersComponent }

  ]
}


];
