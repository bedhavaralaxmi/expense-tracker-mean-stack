/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AddExpense } from './add-expense';
import { ExpenseService } from '../services/expense';

class MockExpenseService {
  add() {
    return { subscribe: (obj: any) => obj.next() };
  }
}

describe('AddExpense', () => {
  let component: AddExpense;
  let fixture: ComponentFixture<AddExpense>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddExpense, FormsModule],
      providers: [{ provide: ExpenseService, useClass: MockExpenseService }]
    }).compileComponents();

    fixture = TestBed.createComponent(AddExpense);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error message if fields are empty', () => {
    component.title = '';
    component.amount = null;
    component.date = '';
    component.category = '';
    component.addExpense();
    expect(component.successMessage).toBe('❌ Please fill all fields');
  });

  it('should show success message if valid data is given', () => {
    component.category = 'Food';
    component.title = 'Lunch';
    component.amount = 100;
    component.date = '2025-11-11';
    component.addExpense();
    expect(component.successMessage).toBe('Expense added successfully! ✅');
  });
})