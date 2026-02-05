import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService, OrderDTO } from '../../../../api/order.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent implements OnInit {
  orders: OrderDTO[] = [];
  isLoading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        Swal.fire('Erreur', 'Impossible de charger les commandes', 'error');
      }
    });
  }

  validateOrder(id: number) {
    Swal.fire({
      title: 'Valider la commande ?',
      text: "Cela réservera le stock et changera le statut.",
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, valider'
    }).then((result) => {
      if (result.isConfirmed) {
        this.orderService.validateOrder(id).subscribe({
          next: () => {
            Swal.fire('Validée!', 'La commande a été validée.', 'success');
            this.loadOrders();
          },
          error: (err) => Swal.fire('Erreur', err.error?.message || 'Stock insuffisant ?', 'error')
        });
      }
    });
  }
}