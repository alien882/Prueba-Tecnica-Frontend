import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {ProductService} from '../../services/product.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, TableModule, ButtonModule],
  template: `
    <p-table [value]="products" [tableStyle]="{ 'min-width': '50rem' }">
      <ng-template pTemplate="header">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-product>
        <tr>
          <td>{{ product.id }}</td>
          <td>{{ product.name }}</td>
          <td>{{ product.price }}</td>
          <td>{{ product.stock }}</td>
          <td>
            <p-button label="editar" (click)="edit(product.id)"></p-button>
            <p-button label="borrar" (click)="delete(product.id)"></p-button>
          </td>
        </tr>
      </ng-template>
    </p-table>
    <p-button label="Create New" (click)="create()"></p-button>
    <p-button label="See categories" (click)="toCategories()"></p-button>
  `,
  styles: ``
})
export class ProductListComponent implements OnInit {
  products: any[] = [];

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.productService.getAll().subscribe(data => this.products = data);
  }

  create(): void {
    this.router.navigate(['/products/create']);
  }

  edit(id: number): void {
    this.router.navigate(['/products/edit', id]);
  }

  delete(id: number): void {
    this.productService.delete(id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== id);
    });
  }

  toCategories() {
    this.router.navigate(['/products/categories']);
  }
}
