import { Routes } from '@angular/router';

import { Login } from './login/login';
import { AddExpense } from './add-expense/add-expense';
import { ExpenseList } from './expense-list/expense-list';
import { DashboardComponent } from './dashboard/dashboard';
import { AuthGuard } from './login/Auth-gaurd';
import { Register } from './register/register';

export const routes: Routes = [
  { path: 'register', component: Register },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },

  { path: 'add-expense', component: AddExpense, canActivate: [AuthGuard] },
  { path: 'expenses', component: ExpenseList, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] }
];