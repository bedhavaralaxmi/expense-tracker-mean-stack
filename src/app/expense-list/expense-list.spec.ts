/// <reference types="jasmine" />
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ExpenseList } from './expense-list';
import { ExpenseService } from '../services/expense';
import { Expense } from '../services/expense';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';

// Mock data
const mockExpenses: Expense[] = [
  { _id: '1', title: 'Pizza', amount: 200, category: 'Food', date: '2025-11-01' },
  { _id: '2', title: 'Bus Ticket', amount: 50, category: 'Travel', date: '2025-11-02' },
  { _id: '3', title: 'Dress', amount: 800, category: 'Shopping', date: '2025-10-30' }
];

// Mock ExpenseService
class MockExpenseService {
  getAll = jasmine.createSpy().and.returnValue(of(mockExpenses));
  deleteExpense = jasmine.createSpy().and.returnValue(of({ success: true }));
  updateExpense = jasmine.createSpy().and.returnValue(of({ success: true }));
}

describe('ExpenseList Component', () => {
  let component: ExpenseList;
  let fixture: ComponentFixture<ExpenseList>;
  let expenseService: MockExpenseService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, FormsModule, NgChartsModule, ExpenseList],
      providers: [{ provide: ExpenseService, useClass: MockExpenseService }]
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseList);
    component = fixture.componentInstance;
    expenseService = TestBed.inject(ExpenseService) as unknown as MockExpenseService;
    fixture.detectChanges();
  });

  //  Test 1: should create component
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Test 2: should load expenses on init
  it('should load expenses on init', () => {
    expect(expenseService.getAll).toHaveBeenCalled();
    expect(component.expenses.length).toBe(mockExpenses.length);
  });

  // Test 3: should filter expenses correctly
  it('should filter by category', () => {
    component.selectedCategory = 'Food';
    component.applyFilters();
    expect(component.filteredExpenses.length).toBe(1);
    expect(component.filteredExpenses[0].category).toBe('Food');
  });

  //  Test 4: should delete expense
  it('should call deleteExpense service', () => {
    const id = '1';
    component.deleteExpense(id);
    expect(expenseService.deleteExpense).toHaveBeenCalledWith(id);
  });

  //  Test 5: should handle error in loadExpenses
  it('should handle error when service fails', () => {
    expenseService.getAll.and.returnValue(throwError(() => new Error('Server Error')));
    spyOn(console, 'error');
    component.loadExpenses();
    expect(console.error).toHaveBeenCalled();
  });

  // Test 6: should set editing index on edit
  it('should enter edit mode', () => {
    component.filteredExpenses = [...mockExpenses];
    component.onEdit(0);
    expect(component.editingIndex).toBe(0);
    expect(component.editTitle).toBe(mockExpenses[0].title);
  });

  // Test 7: should save edited expense
  it('should update expense on save', () => {
    component.filteredExpenses = JSON.parse(JSON.stringify(mockExpenses));
    component.editingIndex = 0;
    component.editTitle = 'Updated Pizza';
    component.editAmount = 300;
    component.editDate = '2025-11-05';
    
    component.saveEdit();
    expect(expenseService.updateExpense).toHaveBeenCalled();
  });

  //  Test 8: should refresh charts after filtering
  it('should refresh charts after applyFilters', () => {
    spyOn(component, 'refreshCharts');
    component.applyFilters();
    expect(component.refreshCharts).toHaveBeenCalled();
  });

  //  Test 9: should calculate total amount correctly
  it('should calculate total amount correctly', () => {
    component.filteredExpenses = mockExpenses;
    const total = component.totalAmount();
    expect(total).toBe(1050);
  });
});