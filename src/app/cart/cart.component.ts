import { Component, OnInit } from '@angular/core';

interface Product {
  name: string;
  image: string;
  alt: string;
  price: number;
  discount: number;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  heading = 'Your Organic Cart';
  note = '100% Organic Products - Certified & Fresh';
  showProducts: boolean = true;

  products: Product[] = [
    { name: 'Fried Gram', image: 'assets/fried gram.jpeg', alt: 'Fried Gram', price: 80, discount: 10, quantity: 1 },
    { name: 'Raisin (Kishmish)', image: 'assets/raisins.jpeg', alt: 'Raisins', price: 150, discount: 5, quantity: 1 },
    { name: 'Pistachio', image: 'assets/pistachio.jpeg', alt: 'Pistachios', price: 300, discount: 15, quantity: 1 },
    { name: 'Organic Jaggery', image: 'assets/organic jaggery.jpeg', alt: 'Organic Jaggery', price: 90, discount: 8, quantity: 1 },
    { name: 'Moong Dal', image: 'assets/moong dal.jpeg', alt: 'Moong Dal', price: 70, discount: 5, quantity: 1 },
    { name: 'Mirchi Powder', image: 'assets/mirchi powder.jpeg', alt: 'Mirchi Powder', price: 100, discount: 10, quantity: 1 },
    { name: 'Red Chilly Powder', image: 'assets/red-chilly-powder.jpeg', alt: 'Red Chilly Powder', price: 120, discount: 12, quantity: 1 },
    { name: 'Organic Jaggery 2', image: 'assets/organic jaggery.jpeg', alt: 'Organic Jaggery 2', price: 95, discount: 5, quantity: 1 },
     { name: 'panchmeva mix', image: 'assets/panchmeva mix.jpg', alt: 'panchmeva mix', price: 90, discount: 10, quantity: 1 },
      { name: 'cape spice', image: 'assets/cape spice.png', alt: 'cape spice', price: 90, discount: 10, quantity: 1 },
       { name: 'cashew nut', image: 'assets/cashew nuts.jpeg', alt: 'cashew nuts', price: 90, discount: 10, quantity: 1 },
        { name: 'consicious food', image: 'assets/consicious food.png', alt: 'consicious food', price: 90, discount: 10, quantity: 1 },
        { name: 'walnut', image: 'assets/walnut.png', alt: 'walnut', price: 90, discount: 10, quantity: 1 }
  ];

  cart: Product[] = [];

  ngOnInit(): void {
    const storedCart = localStorage.getItem('cart');
    this.cart = storedCart ? JSON.parse(storedCart) : [];
  }

  saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  addToCart(product: Product) {
    const existingItem = this.cart.find(item => item.name === product.name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product });
    }
    this.saveCartToStorage();
  }

  increaseQty(item: Product) {
    item.quantity += 1;
    this.saveCartToStorage();
  }

  decreaseQty(item: Product) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      this.removeItem(item);
    }
    this.saveCartToStorage();
  }

  removeItem(item: Product) {
    this.cart = this.cart.filter(i => i !== item);
    this.saveCartToStorage();
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, item) =>
      total + item.price * item.quantity * (1 - item.discount / 100), 0);
  }

  placeOrder() {
    alert('✅ Your order has been placed!');
    this.cart = [];
    this.saveCartToStorage();
  }
  
}
