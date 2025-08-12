import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { CartComponent } from './cart/cart.component';
import { ProductComponent } from './product/product.component';
import { TrackComponent } from './track/track.component';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './pages/about/about.component';
import { DryfruitComponent } from './dryfruit/dryfruit.component';
import { OrderComponent } from './order/order.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { SubscriptionComponent } from './subscription/subscription.component';



 // ✅ Make sure this is imported

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // ✅ Redirect to 'home'
  { path: 'home', component: HomeComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
 { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'products', component: ProductComponent },
  { path: 'order', component: OrderComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'cart', component: CartComponent },
  { path: 'track', component: TrackComponent },
  {path:'login',component:LoginComponent},
  { path: 'about', component: AboutComponent },
  { path: 'dryfruit', component: DryfruitComponent },
    { path: 'dashboard', component: DashboardComponent },
     { path: 'checkout', component: CheckoutComponent },
     {path:'subscription',component:SubscriptionComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
