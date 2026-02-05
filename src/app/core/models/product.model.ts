export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  active: boolean;
}

export interface ProductQuery {
  page: number;
  size: number;
  sort: string;
  search: string;
  category: string;
  active: boolean;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
}