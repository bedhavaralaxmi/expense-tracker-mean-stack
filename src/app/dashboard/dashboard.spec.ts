import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { DashboardComponent } from './dashboard';
import { ExpenseService, Expense } from '../services/expense';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';


const mockExpenses: Expense[] = [
  { _id: '1', title: 'Pizza', amount: 200, category: 'Food', date: '2025-01-12' },
  { _id: '2', title: 'Bus Ticket', amount: 50, category: 'Travel', date: '2025-02-15' },
  { _id: '3', title: 'Dress', amount: 800, category: 'Shopping', date: '2025-02-20' },
  { _id: '4', title: 'Electricity Bill', amount: 400, category: 'Bills', date: '2025-03-10' }
];

class MockExpenseService {
  getAll = jasmine.createSpy().and.returnValue(of(mockExpenses));
}

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let expenseService: MockExpenseService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, NgChartsModule, DashboardComponent],
      providers: [{ provide: ExpenseService, useClass: MockExpenseService }]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    expenseService = TestBed.inject(ExpenseService) as unknown as MockExpenseService;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  
  it('should load expenses on init', () => {
    expect(expenseService.getAll).toHaveBeenCalled();
    expect(component.expenses.length).toBe(mockExpenses.length);
  });

  //  should prepare category chart correctly
  it('should prepare category chart correctly', () => {
    component.expenses = mockExpenses;
    component.prepareCategoryChart();
    const labels = component.pieChartData.labels as string[];
    expect(labels).toContain('Food');
    expect(labels).toContain('Travel');
    expect(labels).toContain('Shopping');
    expect(component.pieChartData.datasets[0].data.length).toBeGreaterThan(0);
  });

  //  should prepare monthly chart correctly
  it('should prepare monthly chart correctly', () => {
    component.expenses = mockExpenses;
    component.prepareMonthlyChart();
    const data = component.lineChartData.datasets[0].data as number[];
    expect(data[0]).toBe(200); 
    expect(data[1]).toBe(850); 
    expect(data[2]).toBe(400); 
  });

  //  should refresh both charts
  it('should refresh charts', () => {
    spyOn(component, 'prepareCategoryChart');
    spyOn(component, 'prepareMonthlyChart');
    component.refreshCharts();
    expect(component.prepareCategoryChart).toHaveBeenCalled();
    expect(component.prepareMonthlyChart).toHaveBeenCalled();
  });

  //  should handle error in loadExpenses
  it('should handle error in loadExpenses', () => {
    expenseService.getAll.and.returnValue(throwError(() => new Error('Server error')));
    spyOn(console, 'error');
    component.loadExpenses();
    expect(console.error).toHaveBeenCalled();
  });
});