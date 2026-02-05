import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardService, DashboardStats, RecentOrder, LowStockProduct } from '../../../api/adminDashboard.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboardComponent implements OnInit {

  statsDisplay: any[] = [];
  recentOrders: RecentOrder[] = [];
  lowStockProducts: LowStockProduct[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.dashboardService.getStats().subscribe({
      next: (data: DashboardStats) => {
        this.statsDisplay = [
          { title: 'Utilisateurs', value: data.totalUsers, icon: 'bx-user', color: 'blue' },
          { title: 'Total Commandes', value: data.totalOrders, icon: 'bx-cart', color: 'green' },
          { title: 'Revenus', value: data.totalRevenue, icon: 'bx-dollar-circle', color: 'orange', isMoney: true },
          { title: 'Alerte Stock', value: data.lowStockCount, icon: 'bx-error', color: 'red' }
        ];
      },
      error: (e: any) => console.error('Stats Error:', e)
    });

    this.dashboardService.getRecentOrders().subscribe({
      next: (data: RecentOrder[]) => {
        this.recentOrders = data.map(order => ({
          ...order,
          statusClass: this.getStatusClass(order.status)
        }));
      },
      error: (e: any) => console.error('Orders Error:', e)
    });

    this.dashboardService.getLowStockProducts().subscribe({
      next: (data: LowStockProduct[]) => {
        this.lowStockProducts = data;
      },
      error: (e: any) => console.error('Stock Error:', e)
    });
  }

  getStatusClass(status: string): string {
    if (!status) return 'primary';
    switch (status.toUpperCase()) {
      case 'DELIVERED':
      case 'LIVRÉ': return 'success';
      case 'CONFIRMED': return 'info';
      case 'PENDING':
      case 'EN_COURS': return 'warning';
      case 'CANCELED':
      case 'ANNULÉ': return 'danger';
      default: return 'primary';
    }
  }
}