import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface CartItem {
  name: string;
  quantity: number;
  price: number;
}

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm: FormGroup;
  orderConfirmed = false;
  selectedPayment = 'UPI';

  cartItems: CartItem[] = [];
  totalPrice = 0;

  constructor(private fb: FormBuilder) {
    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      zip: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      payment: ['UPI', Validators.required],

      // UPI
      upiId: [''],

      // Card
      cardNumber: [''],
      expiry: [''],
      cvv: ['']
    });
  }

  ngOnInit(): void {
    // Dummy Cart
    this.cartItems = [
      { name: 'Organic Almonds', quantity: 1, price: 400 },
      { name: 'Organic Honey', quantity: 2, price: 250 }
    ];
    this.calculateTotal();

    // Watch payment selection
    this.checkoutForm.get('payment')?.valueChanges.subscribe(method => {
      this.selectedPayment = method;
      this.clearPaymentFields();
    });
  }

  calculateTotal(): void {
    this.totalPrice = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  clearPaymentFields(): void {
    this.checkoutForm.patchValue({
      upiId: '',
      cardNumber: '',
      expiry: '',
      cvv: ''
    });
  }

  confirmOrder(): void {
    const method = this.checkoutForm.get('payment')?.value;

    // Validate payment fields
    if (method === 'UPI' && !this.checkoutForm.get('upiId')?.value) {
      alert('Please enter your UPI ID.');
      return;
    }

    if (method === 'Card') {
      const cardNumber = this.checkoutForm.get('cardNumber')?.value;
      const expiry = this.checkoutForm.get('expiry')?.value;
      const cvv = this.checkoutForm.get('cvv')?.value;
      if (!cardNumber || !expiry || !cvv) {
        alert('Please enter full card details.');
        return;
      }
    }

    if (this.checkoutForm.valid) {
      console.log('Order Placed:', this.checkoutForm.value);
      this.orderConfirmed = true;
      alert('🎉 Order Placed Successfully!');
      this.checkoutForm.reset({ payment: 'UPI' });
    } else {
      alert('⚠️ Fill all required details correctly!');
      this.checkoutForm.markAllAsTouched();
    }
  }
}
