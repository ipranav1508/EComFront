import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Product } from '../data-type';
import {
  BehaviorSubject,
  debounceTime,
  map,
  Observable
} from 'rxjs';

import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private productApi =
    'https://localhost:7268/api/products';

  private categoryApi =
    'https://localhost:7268/api/categories';

  isProductPresent =
    new BehaviorSubject<boolean>(false);

  isProductError =
    new EventEmitter<boolean>(false);

  constructor(private http: HttpClient) {}

  // CATEGORY APIs

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(
      `${this.categoryApi}/GetCategories`
    );
  }

  // PRODUCT APIs

  addProduct(data: Product) {
    return this.http.post(
      `${this.productApi}/CreateProduct`,
      data
    );
  }

  productList(): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.productApi}/GetProducts`
    );
  }

  getProduct(id: string) {
    return this.http.get<Product>(
      `${this.productApi}/GetProductById/${id}`
    );
  }

  trendyProducts(): Observable<Product[]> {

  return this.http
    .get<Product[]>(
      `${this.productApi}/GetProducts`
    )
    .pipe(
      map(products => products.slice(0, 8))
    );
}

  deleteProduct(id: string): Observable<Product> {
    return this.http.delete<Product>(
      `${this.productApi}/DeleteProduct/${id}`
    );
  }

  updateProduct(data: Product): Observable<Product> {
    return this.http.put<Product>(
      `${this.productApi}/UpdateProduct/${data.id}`,
      data
    );
  }

  searchProducts(query: string) {

    return this.productList().pipe(

      debounceTime(300),

      map((products) => {

        if (!query?.trim()) {
          return [];
        }

        const lowerQuery =
          query.toLowerCase();

        return products.filter((product: any) =>

          product.name
            ?.toLowerCase()
            .includes(lowerQuery)

          ||

          product.description
            ?.toLowerCase()
            .includes(lowerQuery)

          ||

          product.categoryName
            ?.toLowerCase()
            .includes(lowerQuery)

          ||

          product.price
            ?.toString()
            .includes(lowerQuery)
        );
      })
    );
  }
}