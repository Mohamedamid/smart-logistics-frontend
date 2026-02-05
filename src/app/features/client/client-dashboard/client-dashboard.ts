import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientDashboardService, DashboardStats, RecentOrder } from './../../../api/clientDashboard.service'; // Check your path
import { AuthService } from '../../../core/auth/auth.service'; 

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.scss'
})
export class ClientDashboard implements OnInit {
  
  clientName: string = 'Client';
  isLoading: boolean = true;
  
  stats: DashboardStats = {
    totalOrders: 0,
    pendingOrders: 0,
    totalSpent: 0,
    cartItemCount: 0
  };

  recentOrders: RecentOrder[] = [];
  pendingOrders: RecentOrder[] = [];

  constructor(
    private clientService: ClientDashboardService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.clientName = user.firstName;
    }
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    this.clientService.getDashboardStats().subscribe({
      next: (data) => this.stats = data,
      error: (err) => console.error('Erreur stats:', err)
    });

    this.clientService.getPendingOrders().subscribe({
      next: (data) => this.pendingOrders = data,
      error: (err) => console.error('Erreur pending:', err)
    });

    this.clientService.getRecentOrders().subscribe({
      next: (data) => {
        this.recentOrders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur commandes:', err);
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'CREATED': return 'pending';
      case 'PENDING': return 'pending';
      case 'DELIVERED': return 'delivered';
      case 'SHIPPED': return 'shipped';
      case 'CANCELED': return 'canceled';
      default: return '';
    }
  }
  
  getStatusLabel(status: string): string {
    switch (status) {
      case 'CREATED': return 'En Attente';
      case 'PENDING': return 'En Attente';
      case 'DELIVERED': return 'Livrée';
      case 'SHIPPED': return 'Expédiée';
      case 'CANCELED': return 'Annulée';
      default: return status;
    }
  }
}