import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product, PageResponse, ProductQuery } from '../../../core/models/product.model';
import * as ProductActions from './product.actions';
import { selectProducts, selectLoading, selectError, selectPagination } from './product.selectors';

@Injectable({
  providedIn: 'root' // ✅ هذا هو السر! السرفيس متوفر للجميع ولا يسبب مشاكل
})
export class ProductFacade {
  private store = inject(Store);

  // Selectors
  products$ = this.store.select(selectProducts);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);
  pagination$ = this.store.select(selectPagination);

  // Actions
  loadProducts() {
    this.store.dispatch(ProductActions.loadProducts());
  }

  setQuery(query: Partial<ProductQuery>) {
    this.store.dispatch(ProductActions.setQuery({ query }));
    this.loadProducts();
  }
}