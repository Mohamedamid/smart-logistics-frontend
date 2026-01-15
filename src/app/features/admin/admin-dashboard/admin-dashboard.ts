import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // ✅ Essential for links
import { DashboardService, DashboardStats, RecentOrder, LowStockProduct } from '../../../api/dashboard.service'; // Adjust path if needed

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
    // 1. Load Stats
    this.dashboardService.getStats().subscribe({
      next: (data: DashboardStats) => {
        this.statsDisplay = [
          { title: 'Utilisateurs', value: data.totalUsers, icon: 'bx-user', color: 'blue' },
          { title: 'Total Commandes', value: data.totalOrders, icon: 'bx-cart', color: 'green' },
          { title: 'Revenus', value: data.totalRevenue, icon: 'bx-dollar-circle', color: 'orange', isMoney: true }, // Added flag for currency
          { title: 'Alerte Stock', value: data.lowStockCount, icon: 'bx-error', color: 'red' }
        ];
      },
      error: (e: any) => console.error('Stats Error:', e)
    });

    // 2. Load Recent Orders
    this.dashboardService.getRecentOrders().subscribe({
      next: (data: RecentOrder[]) => {
        this.recentOrders = data.map(order => ({
          ...order,
          statusClass: this.getStatusClass(order.status)
        }));
      },
      error: (e: any) => console.error('Orders Error:', e)
    });

    // 3. Load Low Stock (From Inventory)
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