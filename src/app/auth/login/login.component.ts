import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ButtonModule} from 'primeng/button';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';
import {InputTextModule} from 'primeng/inputtext';
import {MessageService} from 'primeng/api';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule, ButtonModule, CommonModule, InputTextModule
  ],
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
      <input type="text" pInputText formControlName="username" placeholder="Username" />
      <input pInputText formControlName="password" type="password" placeholder="Password" />
      <p-button type="submit" label="Login" [disabled]="loginForm.invalid"></p-button>
    </form>
    <p-button label="Create Account" (click)="toRegister()"></p-button>
  `,
  styles: ``
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router, private messageService: MessageService) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: () => this.router.navigate(['/categories']),
        error: (err) => this.messageService.add({ severity: 'error', summary: 'Login Failed', detail: err.error.error })
      });
    }
  }

  toRegister() {
    this.router.navigate(['/register']);
  }
}
