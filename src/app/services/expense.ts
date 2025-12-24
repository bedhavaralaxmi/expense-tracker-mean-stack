import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Expense {
  _id?: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {

  private apiUrl = 'http://localhost:5001/api/expenses';

  constructor(private http: HttpClient) {}

  //  common headers method
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getAll(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  add(expense: Expense): Observable<any> {
    return this.http.post(this.apiUrl, expense, {
      headers: this.getAuthHeaders()
    });
  }

  deleteExpense(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  updateExpense(id: string, expense: Expense): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, expense, {
      headers: this.getAuthHeaders()
    });
  }
}