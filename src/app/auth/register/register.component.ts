import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';
import {MessageService} from 'primeng/api';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule, InputTextModule, ButtonModule, CommonModule
  ],
  template: `
    <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
      <input type="text" pInputText formControlName="username" placeholder="Username" />
      <input type="text" pInputText formControlName="email" placeholder="Email" />
      <input type="text" pInputText formControlName="password" type="password" placeholder="Password" />
      <p-button type="submit" label="Register" [disabled]="registerForm.invalid"></p-button>
    </form>
    <p-button label="Login" (click)="toLogin()"></p-button>
  `,
  styles: ``
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router, private messageService: MessageService) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: () => this.router.navigate(['/login']),
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Registration Failed', detail: err.error.error })
      });
    }
  }

  toLogin() {
    this.router.navigate(['/login']);
  }
}
