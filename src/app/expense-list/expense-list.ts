import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Expense } from '../services/expense';
import { AddExpense } from '../add-expense/add-expense';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AddExpense, NgChartsModule],
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.css']
})
export class ExpenseList implements OnInit {
  expenses: Expense[] = [];
  filteredExpenses: Expense[] = [];

  searchText: string = '';
  selectedCategory: string = '';
  selectedMonth: string = '';
  editingIndex: number | null = null;

  editTitle: string = '';
  editAmount: number = 0;
  editDate: string = '';

  pieChartData: ChartData<'pie'> = { labels: [], datasets: [] };
  pieChartOptions: ChartOptions<'pie'> = { responsive: true };

  lineChartData: ChartData<'line'> = { labels: [], datasets: [] };
  lineChartOptions: ChartOptions<'line'> = { responsive: true };

  months = [
    { name: 'Jan', value: '0' }, { name: 'Feb', value: '1' },
    { name: 'Mar', value: '2' }, { name: 'Apr', value: '3' },
    { name: 'May', value: '4' }, { name: 'Jun', value: '5' },
    { name: 'Jul', value: '6' }, { name: 'Aug', value: '7' },
    { name: 'Sep', value: '8' }, { name: 'Oct', value: '9' },
    { name: 'Nov', value: '10' }, { name: 'Dec', value: '11' }
  ];

  categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];

  constructor(private expenseService: ExpenseService) {}

  ngOnInit() {
    this.loadExpenses();

    
    window.addEventListener('expenseAdded', () => {
      this.loadExpenses(); // to refresh list after add
    });
  }

  loadExpenses() {
    this.expenseService.getAll().subscribe({
      next: (data) => {
        this.expenses = data;
        this.applyFilters();
        this.refreshCharts();
      },
      error: (err) => console.error(err)
    });
  }

  applyFilters() {
    this.filteredExpenses = this.expenses.filter(exp => {
      const matchCategory = this.selectedCategory ? exp.category === this.selectedCategory : true;
      const matchMonth = this.selectedMonth ? new Date(exp.date).getMonth() === +this.selectedMonth : true;
      const matchSearch = this.searchText ? exp.title.toLowerCase().includes(this.searchText.toLowerCase()) : true;
      return matchCategory && matchMonth && matchSearch;
    });
    this.refreshCharts();
  }

  totalAmount() {
    return this.filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }

  // Edit Expense
  onEdit(index: number) {
    this.editingIndex = index;
    const exp = this.filteredExpenses[index];
    this.editTitle = exp.title;
    this.editAmount = exp.amount;
    this.editDate = exp.date;
  }

  saveEdit() {
    if (this.editingIndex === null) return;

    const exp = this.filteredExpenses[this.editingIndex];
    exp.title = this.editTitle;
    exp.amount = this.editAmount;
    exp.date = this.editDate;

    this.expenseService.updateExpense(exp._id!, exp).subscribe({
      next: () => {
        this.editingIndex = null;
        this.applyFilters();
      },
      error: (err) => console.error(err)
    });
  }

  deleteExpense(id: string) {
    if (!id) return;
    this.expenseService.deleteExpense(id).subscribe({
      next: () => this.loadExpenses(),
      error: (err) => console.error(err)
    });
  }

  // Charts
  refreshCharts() {
    this.prepareCategoryChart();
    this.prepareMonthlyChart();
  }

  prepareCategoryChart() {
    const categoryTotals: { [key: string]: number } = {};
    this.filteredExpenses.forEach(exp => {
      const cat = exp.category || 'Other';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + exp.amount;
    });

    this.pieChartData = {
      labels: Object.keys(categoryTotals),
      datasets: [
        {
          data: Object.values(categoryTotals),
          backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40']
        }
      ]
    };
  }

  prepareMonthlyChart() {
    const monthTotals = new Array(12).fill(0);
    this.filteredExpenses.forEach(exp => {
      const month = new Date(exp.date).getMonth();
      monthTotals[month] += exp.amount;
    });

    this.lineChartData = {
      labels: this.months.map(m => m.name),
      datasets: [
        {
          label: 'Monthly Expenses',
          data: monthTotals,
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54,162,235,0.2)',
          fill: true,
          tension: 0.3
        }
      ]
    };
  }
  monthlyBudget: number | null = null;
budgetExceeded: boolean = false;
}