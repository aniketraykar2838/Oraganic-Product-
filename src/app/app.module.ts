import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';

import { FormsModule } from '@angular/forms';
import { ContactComponent } from './contact/contact.component';
import { TrackComponent } from './track/track.component';
import { ProductComponent } from './product/product.component';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './pages/about/about.component';
import { FooterComponent } from './footer/footer.component';
import { HeroComponent } from './hero/hero.component';
import { DryfruitComponent } from './dryfruit/dryfruit.component';
import { OrderComponent } from './order/order.component';

import { DashboardComponent } from './dashboard/dashboard.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { SubscriptionComponent } from './subscription/subscription.component';




@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavbarComponent,
    ContactComponent,
    TrackComponent,
    ProductComponent,
    LoginComponent,
    AboutComponent,
    FooterComponent,
    HeroComponent,
    DryfruitComponent,
    OrderComponent,
    
    DashboardComponent,
    ForgotPasswordComponent,
    CheckoutComponent,
    SubscriptionComponent,
     
   
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
     ReactiveFormsModule,
    
     
  ],
  providers: [],
  bootstrap: [AppComponent ,HomeComponent,
    NavbarComponent,
    ContactComponent,
    TrackComponent,
    ProductComponent,
    LoginComponent,
    AboutComponent,
    FooterComponent,
    HeroComponent,
    DryfruitComponent,
    OrderComponent] // ✅ ONLY ONE ROOT COMPONENT
})
export class AppModule { }


