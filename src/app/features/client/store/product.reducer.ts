import { createReducer, on } from '@ngrx/store';
import * as ProductActions from './product.actions';
import { Product, ProductQuery } from '../../../core/models/product.model';

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: any;
  query: ProductQuery;
  pagination: {
    totalElements: number;
    totalPages: number;
    page: number;
    size: number;
  };
}

export const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  query: { page: 0, size: 10, search: '', category: '', sort: '', active: true },
  pagination: { totalElements: 0, totalPages: 0, page: 0, size: 10 }
};

export const productReducer = createReducer(
  initialState,
  
  on(ProductActions.loadProducts, (state) => ({ 
    ...state, 
    loading: true, 
    error: null 
  })),

  on(ProductActions.loadProductsSuccess, (state, { response }) => ({
    ...state,
    loading: false,
    products: response.content,
    pagination: {
      totalElements: response.totalElements,
      totalPages: response.totalPages,
      page: state.query.page,
      size: state.query.size
    }
  })),

  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductActions.setQuery, (state, { query }) => ({
    ...state,
    query: { ...state.query, ...query }
  }))
);