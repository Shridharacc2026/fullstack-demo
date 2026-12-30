import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../environments/environment';

/** Matches ProductsApi.Models.Product (serialized as camelCase JSON). */
export interface ProductItem {
  id: number;
  name: string;
  price: number;
}

@Injectable({
  providedIn: 'root',
})
export class Product {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/api/products`;

  getAll() { return this.http.get<ProductItem[]>(this.baseUrl); }
  add(p: Omit<ProductItem, 'id'>) { return this.http.post<ProductItem>(this.baseUrl, p); }

}
