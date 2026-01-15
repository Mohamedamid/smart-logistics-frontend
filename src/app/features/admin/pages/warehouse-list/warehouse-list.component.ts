import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WarehouseService, Warehouse } from '../../../../api/warehouse.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-warehouse-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './warehouse-list.component.html',
  styleUrl: './warehouse-list.component.scss'
})
export class WarehouseListComponent implements OnInit {
  warehouses: Warehouse[] = [];
  isLoading = true;

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.loadWarehouses();
  }

  loadWarehouses() {
    this.isLoading = true;
    this.warehouseService.getAll().subscribe({
      next: (data : any) => {
        this.warehouses = data;
        this.isLoading = false;
      },
      error: (err : any) => {
        console.error(err);
        this.isLoading = false;
        Swal.fire('Erreur', 'Impossible de charger les entrepôts', 'error');
      }
    });
  }

  openModal(warehouse?: Warehouse) {
    const isEdit = !!warehouse;
    
    Swal.fire({
      title: isEdit ? 'Modifier Entrepôt' : 'Nouvel Entrepôt',
      html: `
        <div style="text-align: left; font-size: 14px;">
          <label style="font-weight:600">Code (Unique)</label>
          <input id="swal-code" class="swal2-input" placeholder="Ex: WH-01" value="${warehouse?.code || ''}" style="width: 100%; margin: 5px 0 15px 0;">
          
          <label style="font-weight:600">Nom</label>
          <input id="swal-name" class="swal2-input" placeholder="Ex: Dépôt Central" value="${warehouse?.name || ''}" style="width: 100%; margin: 5px 0 0 0;">
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Sauvegarder',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#2563eb',
      preConfirm: () => {
        const code = (document.getElementById('swal-code') as HTMLInputElement).value;
        const name = (document.getElementById('swal-name') as HTMLInputElement).value;

        if (!code || !name) {
          Swal.showValidationMessage('Tous les champs sont obligatoires');
          return false;
        }
        return { code, name };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        if (isEdit && warehouse?.id) {
          this.updateWarehouse(warehouse.id, result.value);
        } else {
          this.createWarehouse(result.value);
        }
      }
    });
  }

  createWarehouse(data: Warehouse) {
    this.warehouseService.create(data).subscribe({
      next: () => {
        Swal.fire('Succès', 'Entrepôt ajouté avec succès', 'success');
        this.loadWarehouses();
      },
      error: (err : any) => Swal.fire('Erreur', err.error?.message || 'Code existant ou erreur serveur', 'error')
    });
  }

  updateWarehouse(id: number, data: Warehouse) {
    this.warehouseService.update(id, data).subscribe({
      next: () => {
        Swal.fire('Succès', 'Entrepôt mis à jour', 'success');
        this.loadWarehouses();
      },
      error: (err : any) => Swal.fire('Erreur', 'Erreur lors de la mise à jour', 'error')
    });
  }

  deleteWarehouse(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Impossible de supprimer si l'entrepôt contient du stock !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer'
    }).then((result) => {
      if (result.isConfirmed) {
        this.warehouseService.delete(id).subscribe({
          next: () => {
            this.warehouses = this.warehouses.filter(w => w.id !== id);
            Swal.fire('Supprimé!', "L'entrepôt a été supprimé.", 'success');
          },
          error: () => Swal.fire('Erreur', "Impossible de supprimer (Vérifiez s'il contient des produits)", 'error')
        });
      }
    });
  }
}