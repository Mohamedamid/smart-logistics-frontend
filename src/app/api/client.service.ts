import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Client {
  id?: number;
  name: string;
  email: string;  
  userId: number; 
}

export interface ClientRequest {
  name: string;
  email: string;
  password?: string;
}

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
  providedIn: 'root'
})

export class ClientService {

  private apiUrl = 'http://localhost:8082/api/clients';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl);
  }

  getById(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`);
  }


  create(client: ClientRequest): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }


  update(id: number, client: ClientRequest): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


}