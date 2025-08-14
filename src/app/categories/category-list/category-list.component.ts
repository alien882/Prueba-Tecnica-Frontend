import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {CategoryService} from '../../services/category.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-category-list',
  imports: [CommonModule, TableModule, ButtonModule],
  template: `
    <p-table [value]="categories" [tableStyle]="{ 'min-width': '50rem' }">
      <ng-template pTemplate="header">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-category>
        <tr>
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
          <td>{{ category.description }}</td>
          <td>
            <p-button label="editar" (click)="edit(category.id)"></p-button>
            <p-button label="eliminar" (click)="delete(category.id)"></p-button>
          </td>
        </tr>
      </ng-template>
    </p-table>
    <p-button label="Create New" (click)="create()"></p-button>
    <p-button label="See products" (click)="toProducts()"></p-button>
  `,
  styles: ``
})
export class CategoryListComponent implements OnInit {
  categories: any[] = [];

  constructor(private categoryService: CategoryService, private router: Router) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe(data => this.categories = data);
  }

  toProducts() {
    this.router.navigate(['/products']);
  }

  create(): void {
    this.router.navigate(['/categories/create']);
  }

  edit(id: number): void {
    this.router.navigate(['/categories/edit', id]);
  }

  delete(id: number): void {
    this.categoryService.delete(id).subscribe(() => {
      this.categories = this.categories.filter(c => c.id !== id);
    });
  }
}
