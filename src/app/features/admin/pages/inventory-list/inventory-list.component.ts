import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InventoryService, Inventory, InventoryRequest } from '../../../../api/inventory.service'; // تأكد من المسار
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.scss'
})
export class InventoryListComponent implements OnInit {
  inventories: Inventory[] = [];
  isLoading = true;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit() {
    this.loadInventories();
  }

  loadInventories() {
    this.isLoading = true;
    this.inventoryService.getAllInventories().subscribe({
      next: (data: Inventory[]) => {
        this.inventories = data;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Erreur chargement stock:', err);
        this.isLoading = false;
      }
    });
  }

  // 🔥 دالة فتح نافذة إنشاء مخزون جديد
  openCreateModal() {
    Swal.fire({
      title: 'Initialiser un Stock',
      html: `
        <div style="text-align: left; font-size: 14px;">
          <label style="font-weight:600">ID Produit</label>
          <input id="swal-prod" type="number" class="swal2-input" placeholder="Ex: 1" style="margin: 5px 0 10px 0; width: 100%">
          
          <label style="font-weight:600">ID Entrepôt</label>
          <input id="swal-ware" type="number" class="swal2-input" placeholder="Ex: 1" style="margin: 5px 0 10px 0; width: 100%">
          
          <label style="font-weight:600">Quantité Initiale</label>
          <input id="swal-qty" type="number" class="swal2-input" value="0" min="0" style="margin: 5px 0 10px 0; width: 100%">
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Créer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#2563eb',
      preConfirm: () => {
        const productId = (document.getElementById('swal-prod') as HTMLInputElement).value;
        const warehouseId = (document.getElementById('swal-ware') as HTMLInputElement).value;
        const quantity = (document.getElementById('swal-qty') as HTMLInputElement).value;

        if (!productId || !warehouseId) {
          Swal.showValidationMessage('Produit et Entrepôt sont obligatoires');
          return false;
        }
        return { 
          productId: Number(productId), 
          warehouseId: Number(warehouseId),
          quantityOnHand: Number(quantity),
          quantityReserved: 0 
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.saveNewInventory(result.value);
      }
    });
  }

  saveNewInventory(data: InventoryRequest) {
    this.inventoryService.createInventory(data).subscribe({
      next: () => {
        Swal.fire('Succès', 'Stock initialisé avec succès !', 'success');
        this.loadInventories(); // تحديث الجدول
      },
      error: (err: any) => {
        Swal.fire('Erreur', err.error?.message || 'Ce stock existe déjà ou données invalides', 'error');
      }
    });
  }
}