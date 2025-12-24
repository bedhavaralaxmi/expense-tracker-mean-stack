import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Expense } from '../services/expense';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.html',
  styleUrls: ['./add-expense.css']
})
export class AddExpense {
  title = '';
  amount: number | null = null;
  date = '';
  category = '';
  categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];
  todayDate = new Date().toISOString().split('T')[0];  //  HTML max date
  successMessage = '';
  titleError = '';
  amountError = '';
  dateError = '';

  constructor(private expenseService: ExpenseService) {}

  addExpense() {
    // to Reset errors
    this.titleError = this.amountError = this.dateError = '';
    this.successMessage = '';

    //for Title validation
    if (!this.title.trim()) this.titleError = 'Title is required';

    //  for Amount validation
    if (!this.amount || this.amount <= 0) {
      this.amountError = 'Amount must be greater than 0';
    }

    // Date validation
    const today = new Date().toISOString().split('T')[0];
    if (!this.date) {
      this.dateError = 'Date is required';
    } else if (this.date > today) {
      this.dateError = 'Future date not allowed';
    }

    // Category validation
    if (!this.category) {
      this.successMessage = '❌ Please fill all fields';
    }

    if (this.titleError || this.amountError || this.dateError || !this.category) {
      return;
    }

    // Expense Object
    const expense: Expense = {
      title: this.title,
      amount: this.amount!,
      category: this.category,
      date: this.date
    };

    // Send to Backend
    this.expenseService.add(expense).subscribe({
      next: () => {
        this.successMessage = 'Expense added successfully! ✅';
        this.resetForm();

        setTimeout(() => {  // 👈 success msg disappear
          this.successMessage = '';
        }, 2000);

        window.dispatchEvent(new CustomEvent('expenseAdded'));
      },
      error: () => {
        this.successMessage = '❌ Failed to add expense. Please try again.';
      }
    });
  }

  private resetForm() {
    this.title = '';
    this.amount = null;
    this.date = '';
    this.category = '';
  }
}