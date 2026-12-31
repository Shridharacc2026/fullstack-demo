import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductItem } from './services/product';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Header],
  template: `
    <app-header />
    <main>
      <h1>Products</h1>
      @if (error()) { <p style="color:red">{{ error() }}</p> }
      <ul>
        @for (p of products(); track p.id) {
          <li>{{ p.name }} – ₹{{ p.price }}</li>
        }
      </ul>
      <input [(ngModel)]="name" placeholder="Name" />
      <input [(ngModel)]="price" type="number" placeholder="Price" />
      <button type="button" (click)="add()">Add</button>
    </main>
  `,
  styles: `
    main {
      padding: 1.5rem;
    }
  `,
})
export class App implements OnInit {
  private service = inject(Product);
  products = signal<ProductItem[]>([]);
  error = signal('');
  name = '';
  price = 0;

  ngOnInit() { this.load(); }

  load() {
    this.service.getAll().subscribe({
      next: data => this.products.set(data),
      error: err => this.error.set('API call failed: ' + err.message)
    });
  }

  add() {
    this.service.add({ name: this.name, price: this.price })
      .subscribe(() => { this.name = ''; this.price = 0; this.load(); });
  }
}