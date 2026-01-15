import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// واجهة البيانات (للعرض)
export interface Inventory {
  id: number;
  quantityOnHand: number;
  quantityReserved: number;
  lastUpdatedAt: string;
  product: { id: number; name: string; sku: string; category: string };
  warehouse: { id: number; name: string; location: string };
}

// واجهة إنشاء مخزون جديد (Initialisation)
export interface InventoryRequest {
  productId: number;
  warehouseId: number;
  quantityOnHand: number;
  quantityReserved: number;
}

// واجهة الحركات (لزر Stock)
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

  // ✅ GET: جلب القائمة
  getAllInventories(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${this.baseUrl}/inventory`);
  }

  // ✅ POST: إنشاء مخزون جديد (Initialisation)
  createInventory(data: InventoryRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventory`, data);
  }

  // ✅ POST: تسجيل حركة (Movement)
  createMovement(data: InventoryMovementRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/InventoryMovement/creat`, data);
  }
}