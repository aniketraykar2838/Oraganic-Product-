import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.component.html',
  styleUrls: ['./subscription.component.css']
})
export class SubscriptionComponent {
  subscriptionForm: FormGroup;
  isSubmitted = false;

  constructor(private fb: FormBuilder) {
    this.subscriptionForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      plan: ['monthly', Validators.required],
      productType: ['veggies', Validators.required],
      autoDelivery: [true]
    });
  }

  subscribe() {
    if (this.subscriptionForm.valid) {
      this.isSubmitted = true;
      console.log('Subscription Data:', this.subscriptionForm.value);
      // TODO: send data to backend API
      alert('✅ Subscription successful! Thank you.');
      this.subscriptionForm.reset({ plan: 'monthly', productType: 'veggies', autoDelivery: true });
    }
  }
}
