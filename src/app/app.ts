import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { Header } from './header/header';
import { Register } from './register/register';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Header],
  template: `
    <app-header></app-header>
    <router-outlet></router-outlet>
  `,
  styleUrls: ['./app.css']
})
export class App {
  constructor(private router: Router) {}

  ngOnInit() {
    const loggedIn = localStorage.getItem('isLoggedIn');
    const token = localStorage.getItem('token');

    if (!loggedIn || loggedIn !== 'true' || !token) {
      this.router.navigate(['/login']);
    }
  }
  title = 'My Expense Tracker';
  
}