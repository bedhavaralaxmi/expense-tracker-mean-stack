import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ExpenseService, Expense } from './expense';

describe('ExpenseService', () => {
  let service: ExpenseService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ExpenseService]
    });

    service = TestBed.inject(ExpenseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  //  Test 1: Service creation
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  //  Test 2: getAll() should call GET and return expenses
  it('should fetch all expenses', () => {
    const mockExpenses: Expense[] = [
      { _id: '1', title: 'Food', amount: 100, category: 'Food', date: '2025-11-12' },
      { _id: '2', title: 'Travel', amount: 300, category: 'Travel', date: '2025-11-10' }
    ];

    service.getAll().subscribe((expenses) => {
      expect(expenses.length).toBe(2);
      expect(expenses).toEqual(mockExpenses);
    });

    const req = httpMock.expectOne('http://localhost:5001/api/expenses');
    expect(req.request.method).toBe('GET');
    req.flush(mockExpenses);
  });

  //  Test 3: add() should send POST request
  it('should add new expense', () => {
    const newExpense: Expense = { title: 'Shoes', amount: 500, category: 'Shopping', date: '2025-11-10' };

    service.add(newExpense).subscribe((res) => {
      expect(res).toEqual({ success: true });
    });

    const req = httpMock.expectOne('http://localhost:5001/api/expenses');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newExpense);
    req.flush({ success: true });
  });

  // Test 4: deleteExpense() should send DELETE request
  it('should delete expense by id', () => {
    const id = '123';
    service.deleteExpense(id).subscribe((res) => {
      expect(res).toEqual({ success: true });
    });

    const req = httpMock.expectOne(`http://localhost:5001/api/expenses/${id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });

  //  Test 5: updateExpense() should send PUT request
  it('should update expense', () => {
    const id = '1';
    const updatedExpense: Expense = { _id: '1', title: 'Updated Food', amount: 150, category: 'Food', date: '2025-11-12' };

    service.updateExpense(id, updatedExpense).subscribe((res) => {
      expect(res).toEqual({ success: true });
    });

    const req = httpMock.expectOne(`http://localhost:5001/api/expenses/${id}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedExpense);
    req.flush({ success: true });
  });
});