import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  username = '';
  password = '';
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = '❌ Enter both username and password';
      return;
    }

    this.http.post<any>('http://localhost:5001/api/login', {
      username: this.username,
      password: this.password
    })
    .subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token); 
         localStorage.setItem('isLoggedIn', 'true'); 
          window.dispatchEvent(new Event('storage'));

         
        this.router.navigate(['/expenses']);
      },
      error: () => {
        this.errorMessage = '❌ Invalid credentials';
      }
    });
  }
  
}