import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface CartItem {
  id: number;
  productId: number;
  productName: string; 
  productSku: string;
  price: number;
  quantity: number;
  imageUrl: string;
  totalLinePrice: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalPrice: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://localhost:8082/api/client/cart';
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  getMyCart(): Observable<Cart> {
    return this.http.get<Cart>(this.apiUrl).pipe(tap((c) => this.updateCount(c)));
  }

  addToCart(productId: number, quantity: number = 1): Observable<Cart> {
    const params = new HttpParams().set('productId', productId).set('quantity', quantity);
    return this.http
      .post<Cart>(`${this.apiUrl}/add`, {}, { params })
      .pipe(tap((c) => this.updateCount(c)));
  }

  removeFromCart(itemId: number): Observable<Cart> {
    return this.http
      .delete<Cart>(`${this.apiUrl}/remove/${itemId}`)
      .pipe(tap((c) => this.updateCount(c)));
  }

  private updateCount(cart: Cart) {
    const count = cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;
    this.cartCountSubject.next(count);
  }
}
