import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, PageResponse, ProductQuery } from '../core/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogueService {
  private apiUrl = 'http://localhost:8082/api/client/products';

  constructor(private http: HttpClient) {}

  getProducts(query: ProductQuery): Observable<PageResponse<Product>> {
    let params = new HttpParams()
      .set('page', query.page.toString())
      .set('size', query.size.toString());

    if (query.search) {
      params = params.set('keyword', query.search);
    }

    if (query.category) {
      params = params.set('category', query.category);
    }

    if (query.sort) {
      params = params.set('sort', query.sort);
    }

    return this.http.get<PageResponse<Product>>(this.apiUrl, { params });
  }
}