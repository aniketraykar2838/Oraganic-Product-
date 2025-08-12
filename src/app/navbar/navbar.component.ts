import { Component, OnInit } from '@angular/core';
import { CartService, Product } from '../services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  cartItems: Product[] = [];
  totalItems: number = 0;
  totalPrice: number = 0;
  showCart: boolean = false;
  menuVisible: boolean = false;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe((items: Product[]) => {
      this.cartItems = items;
      this.totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      this.totalPrice = items.reduce((sum, item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return sum + discountedPrice * item.quantity;
      }, 0);
    });
  }

  toggleCartDropdown(): void {
    this.showCart = !this.showCart;
  }

  toggleMenu(): void {
    this.menuVisible = !this.menuVisible;
  }

  removeFromCart(product: Product): void {
    this.cartService.removeFromCart(product);
  }
}
