import { Component } from '@angular/core';

@Component({
  selector: 'app-track',
  templateUrl: './track.component.html',
  styleUrls: ['./track.component.css']
})
export class TrackComponent {
  orderId: string = '';
  emailOrPhone: string = '';
  orderStatus: string | null = null;
  estimatedDelivery: string = '';
  step: number = 0;
  notFound = false;

  trackOrder() {
    if (this.orderId === '12345') {
      this.orderStatus = 'Shipped';
      this.estimatedDelivery = 'July 10, 2025';
      this.step = 3;
      this.notFound = false;
    } else if (this.orderId === '67890') {
      this.orderStatus = 'Delivered';
      this.estimatedDelivery = 'July 5, 2025';
      this.step = 4;
      this.notFound = false;
    } else {
      this.orderStatus = null;
      this.step = 0;
      this.notFound = true;
    }
  }
}
