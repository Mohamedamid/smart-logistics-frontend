import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Inventory {
  id: number;
  quantityOnHand: number;
  quantityReserved: number;
  lastUpdatedAt: string;
  product: { id: number; name: string; sku: string; category: string };
  warehouse: { id: number; name: string; location: string };
}

export interface InventoryRequest {
  productId: number;
  warehouseId: number;
  quantityOnHand: number;
  quantityReserved: number;
}

export interface InventoryMovementRequest {
  idProduc: number;
  idWarehouse: number;
  quantity: number;
  referenceDoc: string;
  type: 'INBOUND' | 'OUTBOUND' | 'ADJUSTMENT';
}

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private baseUrl = 'http://localhost:8082/api';

  constructor(private http: HttpClient) {}

  getAllInventories(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${this.baseUrl}/inventory`);
  }

  createInventory(data: InventoryRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventory`, data);
  }

  createMovement(data: InventoryMovementRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/InventoryMovement/creat`, data);
  }

  updateInventory(id: number, data: InventoryRequest): Observable<any> {
    return this.http.put(`${this.baseUrl}/inventory/${id}`, data);
  }

  getInventoryById(id: number): Observable<Inventory> {
    return this.http.get<Inventory>(`${this.baseUrl}/inventory/${id}`);
  }

  deleteInventory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/inventory/${id}`);
  }
}