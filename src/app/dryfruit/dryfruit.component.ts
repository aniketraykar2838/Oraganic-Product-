import { Component } from '@angular/core';

@Component({
  selector: 'app-dryfruit',
  templateUrl: './dryfruit.component.html',
  styleUrls: ['./dryfruit.component.css']
})
export class DryfruitComponent {
  headingLine1: string = 'Premium Dry Fruits Collection';
  headingLine2: string = '100% Natural, Organic & Healthy';
  note: string = 'All images are for illustration purposes only.';

  showProducts: boolean = true;

  products = [
    { name: 'Almonds', price: 450, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Almonds' },
    { name: 'Cashews', price: 500, discount: 15, image: 'assets/cashew nuts.jpeg', alt: 'Cashews' },
    { name: 'Raisins', price: 300, discount: 5, image: 'assets/raisins.jpeg', alt: 'Raisins' },
     { name: 'panchmeva mix', price: 270, discount: 5, image: 'assets/panchmeva mix.jpg', alt: 'panchmeva mix' },
     { name: 'walnut', price: 300, discount: 5, image: 'assets/walnut.png', alt: 'walnut' },
      { name: 'panchmeva mix', image: 'assets/panchmeva mix.jpg', alt: 'panchmeva mix', price: 90, discount: 10, quantity: 1 },
      { name: 'cape spice', image: 'assets/cape spice.png', alt: 'cape spice', price: 90, discount: 10, quantity: 1 },
       { name: 'cashew nut', image: 'assets/cashew nuts.jpeg', alt: 'cashew nuts', price: 90, discount: 10, quantity: 1 },
        { name: 'consicious food', image: 'assets/consicious food.png', alt: 'consicious food', price: 90, discount: 10, quantity: 1 },
        { name: 'walnut', image: 'assets/walnut.png', alt: 'walnut', price: 90, discount: 10, quantity: 1 }
  ];
    // Add more dry fruits here
  

  cart: any[] = [];

  addToCart(product: any) {
    const existing = this.cart.find(item => item.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  increaseQty(item: any) {
    item.quantity += 1;
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      this.removeItem(item);
    }
  }

  removeItem(item: any) {
    this.cart = this.cart.filter(i => i !== item);
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, item) =>
      total + item.price * item.quantity * (1 - item.discount / 100), 0);
  }

  placeOrder() {
    alert("Your order has been placed!");
    this.cart = [];
  }
}


