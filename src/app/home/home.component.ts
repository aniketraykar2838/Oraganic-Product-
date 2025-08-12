import { Component, OnInit } from '@angular/core';
import { CartService, Product } from '../services/cart.service';

interface Blog {
  title: string;
  description: string;
  image: string;
  link: string;
  alt: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  cart: Product[] = [];

  // 📧 Newsletter
  newsletterEmail: string = '';
  newsletterSuccess: boolean = false;

  // 📰 Blog Articles
  blogs: Blog[] = [];

  // 📦 Categories
  categories = [
    {
      name: 'Dry Fruits',
      image: 'assets/organic dryfruit.png'
    },
    {
      name: 'Organic Grains',
      image: 'assets/oragaic grain.png'
    },
    {
      name: 'Spices',
      image: 'assets/shopping.webp'
    },
    {
      name: 'Herbal Products',
      image: 'assets/oraganic herbal image.jpg'
    }
  ];

  // 🛍️ Product List
  products: Product[] = [
    { name: 'Cashew', price: 350, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Cashew', quantity: 0 },
    { name: 'Moong Dal', price: 400, discount: 15, image: 'assets/moong dal.jpeg', alt: 'Moong Dal', quantity: 0 },
    { name: 'Pistachios', price: 420, discount: 12, image: 'assets/pistachio.jpeg', alt: 'Pistachios', quantity: 0},
    { name: 'Almonds', price: 450, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Almonds', quantity: 0 },
    { name: 'Fried Gram', price: 80, discount: 10, image: 'assets/fried gram.jpeg', alt: 'Fried Gram', quantity: 0 },
    { name: 'Raisin (Kishmish)', price: 150, discount: 5, image: 'assets/raisins.jpeg', alt: 'Raisins', quantity: 0 },
    { name: 'Pistachio', price: 300, discount: 15, image: 'assets/pistachio.jpeg', alt: 'Pistachio', quantity: 0 },
    { name: 'Organic Jaggery', price: 90, discount: 8, image: 'assets/organic jaggery.jpeg', alt: 'Organic Jaggery', quantity: 0 },
    { name: 'Mirchi Powder', price: 100, discount: 10, image: 'assets/mirchi powder.jpeg', alt: 'Mirchi Powder', quantity: 0 },
    { name: 'Red Chilly Powder', price: 120, discount: 12, image: 'assets/red-chilly-powder.jpeg', alt: 'Red Chilly Powder', quantity: 0 },
    { name: 'Panchmeva Mix', price: 90, discount: 10, image: 'assets/panchmeva mix.jpg', alt: 'Panchmeva Mix', quantity: 0 },
    { name: 'Cape Spice', price: 90, discount: 10, image: 'assets/cape spice.png', alt: 'Cape Spice', quantity: 0 },
    { name: 'Cashew Nut', price: 90, discount: 10, image: 'assets/cashew nuts.jpeg', alt: 'Cashew Nut', quantity: 0 },
    { name: 'Conscious Food', price: 90, discount: 10, image: 'assets/consicious food.png', alt: 'Conscious Food', quantity: 0 },
    { name: 'moong dal', price: 90, discount: 10, image: 'assets/shopping.webp', alt: 'moog dal', quantity:0},
     { name: 'organic shopping', price: 90, discount: 10, image: 'assets/organic dryfruit.png', alt: 'organic shopping', quantity: 0 },
  ];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    // 🛒 Get Cart Data
    this.cartService.cartItems$.subscribe((items: Product[]) => {
      this.cart = items;
    });

    // 📰 Blog Section Data
    this.blogs = [
      {
        title: 'Benefits of Organic Food',
        description: 'Discover how organic food boosts your health and supports the environment.',
        image: 'assets/moong dal.jpeg',
        link: '/blog/benefits-of-organic-food',
        alt: 'Benefits of Organic Food'
      },
      {
        title: 'How We Grow Organics',
        description: 'See the natural farming process behind our organic produce.',
        image: 'assets/walnut.png',
        link: '/blog/how-we-grow',
        alt: 'How We Grow Organics'
      },
      {
        title: 'Clean Eating Guide',
        description: 'Start your journey to healthy living with clean and organic eating tips.',
        image: 'assets/turmerics.jpeg',
        link: '/blog/clean-eating-guide',
        alt: 'Clean Eating Guide'
      }
    ];
  }

  // 🛒 Add to Cart
// ➕ Increase Quantity
increaseQty(product: Product): void {
  product.quantity += 1;
}

// ➖ Decrease Quantity
decreaseQty(product: Product): void {
  if (product.quantity > 1) {
    product.quantity -= 1;
  }
}

// 🛒 Add to Cart
addToCart(product: Product): void {
  this.cartService.addToCart({ ...product }); // Clone to avoid direct mutation
  alert(`${product.name} added to cart!`);
}


  // ❌ Remove from Cart
  removeItem(product: Product): void {
    this.cartService.removeFromCart(product);
  }

  // 💰 Total Price
  getTotalPrice(): number {
    return this.cart.reduce((total, item) => {
      const discountedPrice = item.price * (1 - item.discount / 100);
      return total + discountedPrice * item.quantity;
    }, 0);
  }

  // ✅ Place Order
  placeOrder(): void {
    if (this.cart.length > 0) {
      alert('🎉 Order placed successfully!');
      this.cartService.clearCart();
    } else {
      alert('Your cart is empty!');
    }
  }

 videoSrc: string = 'assets/organic-farm.mp4'; // 👈 Path to video
  videoPoster: string = 'assets/video-thumbnail.jpg'; // 👈 Optional thumbnail

 
}
