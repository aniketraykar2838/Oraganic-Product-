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

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: Product[] = [];
  private cartItems = new BehaviorSubject<Product[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor() {
    this.loadCartFromLocalStorage();
  }

  private loadCartFromLocalStorage(): void {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        this.cart = JSON.parse(saved);
        this.cartItems.next(this.cart);
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
        this.cart = [];
      }
    }
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  // ✅ Add product to cart
  addToCart(product: Product): void {
    const existing = this.cart.find(p => p.name === product.name);
    if (existing) {
      existing.quantity += product.quantity || 1;
    } else {
      this.cart.push({ ...product });
    }
    this.cartItems.next(this.cart);
    this.saveToLocalStorage();
  }

  // ✅ Update quantity of a specific product
  updateQuantity(productName: string, newQuantity: number): void {
    const item = this.cart.find(p => p.name === productName);
    if (item) {
      item.quantity = newQuantity;
      if (item.quantity <= 0) {
        this.removeFromCart(item);
      }
      this.cartItems.next(this.cart);
      this.saveToLocalStorage();
    }
  }

  // ✅ Replace entire cart (if needed)
  updateCart(updatedCart: Product[]): void {
    this.cart = [...updatedCart];
    this.cartItems.next(this.cart);
    this.saveToLocalStorage();
  }

  // ✅ Remove item from cart
  removeFromCart(product: Product): void {
    this.cart = this.cart.filter(p => p.name !== product.name);
    this.cartItems.next(this.cart);
    this.saveToLocalStorage();
  }

  // ✅ Clear entire cart
  clearCart(): void {
    this.cart = [];
    this.cartItems.next(this.cart);
    localStorage.removeItem('cart');
  }

  // ✅ Get cart items
  getCartItems(): Product[] {
    return [...this.cart];
  }

  // ✅ Get total quantity
  getTotalCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  // ✅ Get total price (after discount)
  getTotalPrice(): number {
    return this.cart.reduce((total, item) => {
      const discountedPrice = item.price * (1 - item.discount / 100);
      return total + discountedPrice * item.quantity;
    }, 0);
  }
}
