import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderDTO {
  orderId: number;
  clientName: string; 
  clientEmail: string;
  totalPrice: number;
  orderStatus: string;
  orderCreatedAt: string;
  lines: any[];
}

export interface OrderRequest {
  clientId: number;
  lines: { productId: number; quantity: number }[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = 'http://localhost:8082/api/salesOrder';

  constructor(private http: HttpClient) {}

  getAllOrders(): Observable<OrderDTO[]> {
    return this.http.get<OrderDTO[]>(this.apiUrl);
  }

  createOrder(order: OrderRequest): Observable<any> {
    return this.http.post(this.apiUrl, order);
  }

  validateOrder(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/validate`, {});
  }
}