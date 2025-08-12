import { Component } from '@angular/core';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  submitted: boolean = false;
  passwordMatch: boolean = true;

  onSubmit(): void {
    this.submitted = true;

    if (this.email && this.newPassword && this.confirmPassword) {
      if (this.newPassword === this.confirmPassword) {
        this.passwordMatch = true;
        console.log('✅ Password reset for:', this.email);
        console.log('New password:', this.newPassword);
        // ✅ TODO: Send to backend API here
      } else {
        this.passwordMatch = false;
      }
    }
  }
}
