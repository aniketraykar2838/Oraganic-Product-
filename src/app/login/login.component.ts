import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    if (this.email && this.password) {
      console.log('✅ Login Successful');
      console.log('Email:', this.email);
      console.log('Password:', this.password);
      console.log('Remember Me:', this.rememberMe);

      if (this.rememberMe) {
        localStorage.setItem('savedUser', JSON.stringify({ email: this.email }));
      }

      this.router.navigate(['/dashboard']);
    } else {
      alert('❌ Email and Password are required');
    }
  }
}
