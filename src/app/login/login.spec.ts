import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login'; 
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';


describe('Login Component', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        Login,
      ],
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  // Test 1: should create component
  it('should create', () => {
    expect(component).toBeTruthy(); // ✔ Jasmine matcher
  });

  //  Test 2: show error when username/password empty
  it('should show error when username/password empty', () => {
    component.username = '';
    component.password = '';
    component.login();

    expect(component.errorMessage)
      .toBe('❌ Enter both username and password'); // ✔ Jasmine matcher
  });

  //  Test 3: show invalid credentials error
  it('should show error on invalid credentials', () => {
    component.username = 'wrong';
    component.password = 'wrong';
    component.login();

    const req = httpMock.expectOne('http://localhost:5001/api/login');
    req.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(component.errorMessage)
      .toBe('❌ Invalid credentials'); // Jasmine matcher
  });

  //  Test 4: navigate on success
  it('should navigate on successful login', () => {
    const navigateSpy = spyOn(router, 'navigate');

    component.username = 'admin';
    component.password = '1234';
    component.login();

    const req = httpMock.expectOne('http://localhost:5001/api/login');
    req.flush({ token: 'dummy-token' });

    // Check token stored
    expect(localStorage.getItem('token')).toBe('dummy-token'); 

    // Check navigation
    expect(navigateSpy).toHaveBeenCalledWith(['/expenses']);   //  Jasmine matcher
  });
});