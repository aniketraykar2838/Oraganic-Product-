import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userEmail: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const savedUser = localStorage.getItem('savedUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.userEmail = user.email;
    } else {
      // Not logged in? Redirect to login
      this.router.navigate(['/login']);
    }
  }

  logout(): void {
    localStorage.removeItem('savedUser');
    this.router.navigate(['/login']);
  }
}
