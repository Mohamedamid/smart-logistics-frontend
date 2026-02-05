import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService, Cart, CartItem } from '../../../../api/cart.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  cart: Cart | null = null;
  isLoading = true;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.isLoading = true;
    this.cartService.getMyCart().subscribe({
      next: (data) => {
        this.cart = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur panier:', err);
        this.isLoading = false;
      }
    });
  }

  removeItem(item: CartItem) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Retirer "${item.productName}" du panier ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Oui, retirer',
      cancelButtonText: 'Annuler',
      background: '#fff',
      customClass: {
        popup: 'rounded-popup'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.removeFromCart(item.id).subscribe({
          next: (newData) => {
            this.cart = newData;
            const Toast = Swal.mixin({
              toast: true,
              position: 'top-end',
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true
            });
            Toast.fire({ icon: 'success', title: 'Produit retiré' });
          },
          error: () => {
            Swal.fire('Erreur', 'Impossible de retirer le produit', 'error');
          }
        });
      }
    });
  }
}