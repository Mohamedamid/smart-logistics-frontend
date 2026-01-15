import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Warehouse {
  id?: number;
  code: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {
  // تأكد من البور (8082)
  private apiUrl = 'http://localhost:8082/api/warehouses';

  constructor(private http: HttpClient) {}

  // GET ALL
  getAll(): Observable<Warehouse[]> {
    return this.http.get<Warehouse[]>(this.apiUrl);
  }

  // CREATE
  create(data: Warehouse): Observable<Warehouse> {
    return this.http.post<Warehouse>(this.apiUrl, data);
  }

  // UPDATE
  update(id: number, data: Warehouse): Observable<Warehouse> {
    return this.http.put<Warehouse>(`${this.apiUrl}/${id}`, data);
  }

  // DELETE
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}