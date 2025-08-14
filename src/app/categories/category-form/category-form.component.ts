import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ButtonModule} from 'primeng/button';
import {TextareaModule} from 'primeng/textarea';
import {InputTextModule} from 'primeng/inputtext';
import {ActivatedRoute, Router} from '@angular/router';
import {CategoryService} from '../../services/category.service';

@Component({
  selector: 'app-category-form',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, TextareaModule],
  template: `
    <form [formGroup]="categoryForm" (ngSubmit)="onSubmit()">
      <input type="text" pInputText formControlName="name" placeholder="Name" />
      <textarea formControlName="description" placeholder="Description"></textarea>
      <p-button type="submit" label="Save" [disabled]="categoryForm.invalid"></p-button>
    </form>
  `,
  styles: ``
})
export class CategoryFormComponent implements OnInit {
  categoryForm: FormGroup;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.categoryService.getOne(this.id).subscribe(data => this.categoryForm.patchValue(data));
    }
  }

  onSubmit(): void {
    if (this.categoryForm.valid) {
      const operation = this.id
        ? this.categoryService.update(this.id, this.categoryForm.value)
        : this.categoryService.create(this.categoryForm.value);

      operation.subscribe(() => this.router.navigate(['/categories']));
    }
  }
}
