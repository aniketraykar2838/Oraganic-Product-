import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  user = {
    name: '',
    phone: '',
    message: ''
  };

  generatedOtp: string = '';
  enteredOtp: string = '';
  otpSent: boolean = false;
  otpVerified: boolean = false;
  otpError: boolean = false;

  sendOtp() {
    if (this.user.phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    this.generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    alert('OTP Sent: ' + this.generatedOtp); // Simulate OTP sent
    this.otpSent = true;
    this.otpVerified = false;
    this.otpError = false;
  }

  verifyOtp() {
    if (this.enteredOtp === this.generatedOtp) {
      this.otpVerified = true;
      this.otpError = false;
      alert('OTP Verified Successfully!');
    } else {
      this.otpVerified = false;
      this.otpError = true;
    }
  }

  submitForm() {
    if (!this.otpVerified) {
      alert('Please verify OTP before submitting the form.');
      return;
    }

    console.log('Form Submitted:', this.user);
    alert('Thank you! Your message has been sent.');
    this.resetForm();
  }

  resetForm() {
    this.user = { name: '', phone: '', message: '' };
    this.generatedOtp = '';
    this.enteredOtp = '';
    this.otpSent = false;
    this.otpVerified = false;
    this.otpError = false;
  }
}
