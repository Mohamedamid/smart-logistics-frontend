import { createAction, props } from '@ngrx/store';
import { Product, PageResponse, ProductQuery } from '../../../core/models/product.model';

export const loadProducts = createAction('[Catalogue] Load Products');

export const loadProductsSuccess = createAction(
  '[Catalogue] Load Products Success',
  props<{ response: PageResponse<Product> }>()
);

export const loadProductsFailure = createAction(
  '[Catalogue] Load Products Failure',
  props<{ error: any }>()
);

export const setQuery = createAction(
  '[Catalogue] Set Query',
  props<{ query: Partial<ProductQuery> }>()
);