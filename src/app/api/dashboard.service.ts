import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ✅ Interfaces matching Backend DTOs
export interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  lowStockCount: number;
}

export interface RecentOrder {
  id: number;
  clientName: string;
  date: string;       // LocalDateTime (ISO String)
  amount: number;     // Total Price calculated in Backend
  status: string;
  statusClass?: string; // For UI Colors
}

export interface LowStockProduct {
  id: number;
  name: string;
  sku: string;
  quantity: number;   // Comes from Inventory quantityOnHand
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8082/api/dashboard'; // ⚠️ Check Port

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`);
  }

  getRecentOrders(): Observable<RecentOrder[]> {
    return this.http.get<RecentOrder[]>(`${this.apiUrl}/recent-orders`);
  }

  getLowStockProducts(): Observable<LowStockProduct[]> {
    return this.http.get<LowStockProduct[]>(`${this.apiUrl}/low-stock`);
  }
}