import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Important pour routerLink
import Swal from 'sweetalert2';
import { InventoryService, Inventory } from '../../../../api/inventory.service';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.scss'
})
export class InventoryListComponent implements OnInit {

  inventories: Inventory[] = []; 
  isLoading: boolean = true;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadInventories();
  }

  loadInventories() {
    this.isLoading = true;
    this.inventoryService.getAllInventories().subscribe({
      next: (data) => {
        this.inventories = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  deleteInventory(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer'
    }).then((result) => {
      if (result.isConfirmed) {
        this.inventoryService.deleteInventory(id).subscribe({
          next: () => {
            this.inventories = this.inventories.filter(i => i.id !== id);
            Swal.fire('Supprimé!', 'Enregistrement supprimé.', 'success');
          },
          error: () => Swal.fire('Erreur', 'Impossible de supprimer.', 'error')
        });
      }
    });
  }
}