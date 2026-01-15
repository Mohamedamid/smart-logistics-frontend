import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService, Product } from '../../../../api/product.service'; // تأكد من المسار
import { InventoryService, InventoryMovementRequest } from '../../../../api/inventory.service'; // ✅ Import
import Swal from 'sweetalert2'; // ✅ Import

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
    private inventoryService: InventoryService // ✅ حقن السرفيس
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getActiveProducts().subscribe({
      next: (data : any) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err : any) => {
        console.error('Erreur:', err);
        this.isLoading = false;
      }
    });
  }

  deleteProduct(id: number) {
    if(confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p.id !== id);
        },
        error: (err : any) => Swal.fire('Erreur', 'Impossible de supprimer', 'error')
      });
    }
  }

  toggleStatus(product: Product) {
    if (!product.id) return;
    this.productService.toggleProductStatus(product.id).subscribe({
      next: () => product.active = !product.active,
      error: () => Swal.fire('Erreur', 'Impossible de changer le statut', 'error')
    });
  }

  // ==========================================
  // 🔥 منطق إدارة المخزون (الجديد)
  // ==========================================
  openStockModal(product: Product) {
    Swal.fire({
      title: `Gestion Stock: ${product.name}`,
      html: `
        <div style="text-align: left; font-size: 14px;">
          <label style="font-weight:600">Type de Mouvement</label>
          <select id="swal-type" class="swal2-input" style="width: 100%; margin: 5px 0 15px 0;">
            <option value="INBOUND">📥 Entrée (Achat)</option>
            <option value="OUTBOUND">📤 Sortie (Vente/Perte)</option>
            <option value="ADJUSTMENT">🔧 Ajustement (Correction)</option>
          </select>
          
          <label style="font-weight:600">Quantité</label>
          <input id="swal-qty" type="number" class="swal2-input" placeholder="0" min="1" style="width: 100%; margin: 5px 0 15px 0;">
          
          <label style="font-weight:600">Référence / Document</label>
          <input id="swal-ref" type="text" class="swal2-input" placeholder="ex: BL-2026-001" style="width: 100%; margin: 5px 0 0 0;">
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Enregistrer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#2563eb', // الأزرق الأساسي
      preConfirm: () => {
        const type = (document.getElementById('swal-type') as HTMLInputElement).value;
        const quantity = (document.getElementById('swal-qty') as HTMLInputElement).value;
        const referenceDoc = (document.getElementById('swal-ref') as HTMLInputElement).value;

        if (!quantity || Number(quantity) <= 0) {
          Swal.showValidationMessage('Veuillez entrer une quantité valide (> 0)');
          return false;
        }
        if (!referenceDoc) {
          Swal.showValidationMessage('La référence est obligatoire');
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
      idWarehouse: 1, // ⚠️ هام: تأكد أن لديك Warehouse ID = 1 في الداتابيز
      quantity: data.quantity,
      referenceDoc: data.referenceDoc,
      type: data.type
    };

    this.inventoryService.createMovement(payload).subscribe({
      next: (res : any) => {
        Swal.fire({
          icon: 'success',
          title: 'Stock mis à jour !',
          text: `Nouveau stock total: ${res.quantityOnHand}`, // يعرض الكمية الجديدة من الرد
          timer: 2500
        });
      },
      error: (err : any) => {
        console.error(err);
        const errorMsg = err.error?.message || 'Erreur lors de la mise à jour du stock';
        Swal.fire('Erreur', errorMsg, 'error');
      }
    });
  }
}