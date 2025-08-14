import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ButtonModule} from 'primeng/button';
import {InputTextModule} from 'primeng/inputtext';
import {InputNumberModule} from 'primeng/inputnumber';
import {TextareaModule} from 'primeng/textarea';
import {ActivatedRoute, Router} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {SelectModule} from 'primeng/select';
import {CategoryService} from '../../services/category.service';
import {MessageService} from 'primeng/api';

interface Category {
  id: number;
  name: string;
}

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, TextareaModule, InputNumberModule, SelectModule],
  template: `
    <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
      <input type="text" pInputText formControlName="name" placeholder="Name"/>
      <textarea formControlName="description" placeholder="Description"></textarea>
      <p-inputNumber formControlName="price" placeholder="Price" [min]="0"></p-inputNumber>
      <p-inputNumber formControlName="stock" placeholder="Stock" [min]="0"></p-inputNumber>
      <p-select
        formControlName="category_id"
        [options]="categories"
        optionLabel="name"
        optionValue="id"
        placeholder="Select a Category"
        [showClear]="true"
      ></p-select>
      <p-button type="submit" label="Save" [disabled]="productForm.invalid"></p-button>
    </form>
  `,
  styles: ``
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  categories: Category[] = [];
  id?: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
    private messageService: MessageService
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      category_id: [null]
    });
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    // Fetch categories
    this.categoryService.getAll().subscribe({
      next: (categories) => {
        this.categories = categories.map(cat => ({ id: cat.id, name: cat.name }));
      },
      error: (err) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load categories' });
        console.error('Error fetching categories:', err);
      }
    });

    // Load product data if editing
    if (this.id) {
      this.productService.getOne(this.id).subscribe({
        next: (data) => this.productForm.patchValue(data),
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load product' });
          console.error('Error fetching product:', err);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      const operation = this.id
        ? this.productService.update(this.id, this.productForm.value)
        : this.productService.create(this.productForm.value);

      operation.subscribe(() => this.router.navigate(['/products']));
    }
  }
}
