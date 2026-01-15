import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Login } from '../login';

describe('LoginComponent', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login, ReactiveFormsModule],
    }).compileComponents();
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have invalid form when empty', () => {
    expect(component.form.valid).toBeFalsy();
  });

  it('should validate email field', () => {
    const email = component.form.controls['email'];
    email.setValue('invalid');
    expect(email.valid).toBeFalsy();
    email.setValue('test@email.com');
    expect(email.valid).toBeTruthy();
  });

  it('should validate password field', () => {
    const password = component.form.controls['password'];
    password.setValue('123');
    expect(password.valid).toBeFalsy();
    password.setValue('123456');
    expect(password.valid).toBeTruthy();
  });
});
