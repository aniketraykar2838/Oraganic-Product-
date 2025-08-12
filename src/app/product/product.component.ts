import { Component, OnInit } from '@angular/core';
import { CartService, Product } from '../services/cart.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  headingLine1: string = 'Shop 100% Certified Organic Products';
  headingLine2: string = 'From Organic India™ – Trusted Wellness Brand';
  note: string = 'Buy fresh, healthy, and organic groceries delivered to your home.';
  showProducts: boolean = true;

  cart: Product[] = [];

  products: Product[] = [
    { name: 'Cashew', price: 350, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Cashew', quantity: 1 },
    { name: 'Moong Dal', price: 400, discount: 15, image: 'assets/moong dal.jpeg', alt: 'Moong Dal', quantity: 1 },
    { name: 'Pistachios', price: 420, discount: 12, image: 'assets/pistachio.jpeg', alt: 'Pistachios', quantity: 1 },
    { name: 'Almonds', price: 450, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Almonds', quantity: 1 },
    { name: 'Fried Gram', price: 80, discount: 10, image: 'assets/fried gram.jpeg', alt: 'Fried Gram', quantity: 1 },
    { name: 'Raisin (Kishmish)', price: 150, discount: 5, image: 'assets/raisins.jpeg', alt: 'Raisins', quantity: 1 },
    { name: 'Pistachio', price: 300, discount: 15, image: 'assets/pistachio.jpeg', alt: 'Pistachio', quantity: 1 },
    { name: 'Organic Jaggery', price: 90, discount: 8, image: 'assets/organic jaggery.jpeg', alt: 'Organic Jaggery', quantity: 1 },
    { name: 'Mirchi Powder', price: 100, discount: 10, image: 'assets/mirchi powder.jpeg', alt: 'Mirchi Powder', quantity: 1 },
    { name: 'Red Chilly Powder', price: 120, discount: 12, image: 'assets/red-chilly-powder.jpeg', alt: 'Red Chilly Powder', quantity: 1 },
    { name: 'Panchmeva Mix', price: 90, discount: 10, image: 'assets/panchmeva mix.jpg', alt: 'Panchmeva Mix', quantity: 1 },
     { name: 'oraganic dryfruit', price: 90, discount: 10, image: 'assets/organic dryfruit.png', alt: 'oraganic dryfruit', quantity: 1 },
    { name: 'Cape Spice', price: 90, discount: 10, image: 'assets/cape spice.png', alt: 'Cape Spice', quantity: 1 },
    { name: 'Cashew Nut', price: 90, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Cashew Nut', quantity: 1 },
    { name: 'Conscious Food', price: 90, discount: 10, image: 'assets/consicious food.png', alt: 'Conscious Food', quantity: 1 },
    { name: 'Brown Basmati Rice', price: 90, discount: 10, image: 'assets/Brown basmati Rice.png', alt: 'Brown Basmati Rice', quantity: 1 },
  ];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(cart => {
      this.cart = cart;
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  increaseQty(product: Product): void {
    product.quantity += 1;
    this.cartService.updateCart(this.cart);
  }

  decreaseQty(product: Product): void {
    if (product.quantity > 1) {
      product.quantity -= 1;
      this.cartService.updateCart(this.cart);
    } else {
      this.removeItem(product);
    }
  }

  removeItem(product: Product): void {
    this.cartService.removeFromCart(product);
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, item) => {
      const discountedPrice = item.price * (1 - item.discount / 100);
      return total + discountedPrice * item.quantity;
    }, 0);
  }

  placeOrder(): void {
    if (this.cart.length > 0) {
      alert('🎉 Order placed successfully!');
      this.cartService.clearCart();
    } else {
      alert('Your cart is empty!');
    }
  }
}
