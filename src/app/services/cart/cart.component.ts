import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  name: string;
  price: number;
  discount: number;
  image: string;
  alt: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: Product[] = [];
  private cartItems = new BehaviorSubject<Product[]>([]);
  cartItems$ = this.cartItems.asObservable();

  addToCart(product: Product): void {
    const existing = this.cart.find(p => p.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...product });
    }
    this.cartItems.next(this.cart);
  }

  updateQuantity(productName: string, newQuantity: number): void {
    const item = this.cart.find(p => p.name === productName);
    if (item) {
      item.quantity = newQuantity;
      if (item.quantity <= 0) {
        this.removeFromCart(item);
      } else {
        this.cartItems.next(this.cart);
      }
    }
  }

  removeFromCart(product: Product): void {
    this.cart = this.cart.filter(p => p.name !== product.name);
    this.cartItems.next(this.cart);
  }

  clearCart(): void {
    this.cart = [];
    this.cartItems.next(this.cart);
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, item) => {
      const priceAfterDiscount = item.price - (item.price * item.discount / 100);
      return total + priceAfterDiscount * item.quantity;
    }, 0);
  }

  getCartItems(): Product[] {
    return [...this.cart];
  }
}
