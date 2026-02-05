import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService, Product } from '../../../../api/product.service';
import { InventoryService, InventoryMovementRequest } from '../../../../api/inventory.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;

  constructor(
    private productService: ProductService,
    private inventoryService: InventoryService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getActiveProducts().subscribe({
      next: (data: any) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  // ✅ MODIFICATION : Remplacement de confirm() par Swal Dark
  deleteProduct(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444', // Rouge
      cancelButtonColor: '#334155', // Gris foncé
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      background: '#1e293b', // Fond Sombre
      color: '#f8fafc' // Texte Blanc
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteProduct(id).subscribe({
          next: () => {
            this.products = this.products.filter(p => p.id !== id);
            Swal.fire({
              title: 'Supprimé !',
              text: 'Le produit a été supprimé.',
              icon: 'success',
              background: '#1e293b',
              color: '#f8fafc',
              confirmButtonColor: '#3b82f6'
            });
          },
          error: () => Swal.fire({
            title: 'Erreur',
            text: 'Impossible de supprimer',
            icon: 'error',
            background: '#1e293b',
            color: '#f8fafc'
          })
        });
      }
    });
  }

  toggleStatus(product: Product) {
    if (!product.id) return;

    this.productService.toggleProductStatus(product.id).subscribe({
      next: (res) => {
        product.active = !product.active;

        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          background: '#1e293b',
          color: '#f8fafc'     
        });
        
        Toast.fire({
          icon: 'success',
          title: product.active ? 'Produit activé' : 'Produit désactivé'
        });
      },
      error: (err: any) => {
        console.error(err);

        let backendMessage = "Impossible de modifier le statut.";
        
        if (err.error) {
          if (err.error.message) {
            backendMessage = err.error.message;
          } 
          else if (typeof err.error === 'string') {
            backendMessage = err.error;
          }
        }

        Swal.fire({
          title: 'Action Bloquée',
          text: backendMessage, 
          icon: 'warning',     
          background: '#1e293b',
          color: '#f8fafc',
          confirmButtonColor: '#3b82f6',
          confirmButtonText: 'D\'accord'
        });
      }
    });
  }

  openStockModal(product: Product) {
    Swal.fire({
      title: `Gestion Stock : ${product.name}`,
      background: '#1e293b',
      color: '#f8fafc',
      html: `
        <div class="swal-custom-content">
          <label class="dark-label">Type de Mouvement</label>
          <select id="swal-type" class="swal2-input dark-input">
            <option value="INBOUND">📥 Entrée (Achat)</option>
            <option value="OUTBOUND">📤 Sortie (Vente/Perte)</option>
            <option value="ADJUSTMENT">🔧 Ajustement (Correction)</option>
          </select>
          
          <label class="dark-label">Quantité</label>
          <input id="swal-qty" type="number" class="swal2-input dark-input" placeholder="0" min="1">
          
          <label class="dark-label">Référence / Document</label>
          <input id="swal-ref" type="text" class="swal2-input dark-input" placeholder="ex: BL-2026-001">
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Enregistrer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#3b82f6', 
      cancelButtonColor: '#334155',
      
      preConfirm: () => {
        const type = (document.getElementById('swal-type') as HTMLInputElement).value;
        const quantity = (document.getElementById('swal-qty') as HTMLInputElement).value;
        const referenceDoc = (document.getElementById('swal-ref') as HTMLInputElement).value;

        if (!quantity || Number(quantity) <= 0) {
          Swal.showValidationMessage('Quantité invalide');
          return false;
        }
        if (!referenceDoc) {
          Swal.showValidationMessage('Référence obligatoire');
          return false;
        }
        return { type, quantity: Number(quantity), referenceDoc };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.saveMovement(product.id, result.value);
      }
    });
  }

  saveMovement(productId: number | undefined, data: any) {
    if (!productId) return;

    const payload: InventoryMovementRequest = {
      idProduc: productId,
      idWarehouse: 1,
      quantity: data.quantity,
      referenceDoc: data.referenceDoc,
      type: data.type
    };

    this.inventoryService.createMovement(payload).subscribe({
      next: (res: any) => {
        Swal.fire({
          icon: 'success',
          title: 'Stock mis à jour !',
          text: `Nouveau stock : ${res.quantityOnHand}`,
          timer: 2500,
          background: '#1e293b',
          color: '#f8fafc',
          confirmButtonColor: '#3b82f6'
        });
      },
      error: (err: any) => {
        const errorMsg = err.error?.message || 'Erreur inconnue';
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: errorMsg,
          background: '#1e293b',
          color: '#f8fafc'
        });
      }
    });
  }
}