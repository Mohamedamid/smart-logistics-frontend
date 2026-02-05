import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalSpent: number;
  cartItemCount: number;
}

export interface RecentOrder {
  id: number;
  reference: string;
  date: string;
  status: string;
  totalPrice: number;
}

@Injectable({
  providedIn: 'root',
})
export class ClientDashboardService {
  
  private apiUrl = 'http://localhost:8082/api/client/dashboard';

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`);
  }

  getRecentOrders(): Observable<RecentOrder[]> {
    return this.http.get<RecentOrder[]>(`${this.apiUrl}/recent-orders`);
  }

  getPendingOrders(): Observable<RecentOrder[]> {
    return this.http.get<RecentOrder[]>(`${this.apiUrl}/pending-orders`);
  }
}