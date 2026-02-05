import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { InventoryService } from '../../../../api/inventory.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inventory-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './inventory-form.component.html',
  styleUrl: './inventory-form.component.scss'
})
export class InventoryFormComponent implements OnInit {

  inventoryForm!: FormGroup;
  isEditMode = false;
  inventoryId?: number;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.inventoryId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.inventoryId;

    this.inventoryForm = this.fb.group({
      productId: ['', Validators.required],
      warehouseId: ['', Validators.required],
      quantityOnHand: [0, [Validators.required, Validators.min(0)]],
      quantityReserved: [0, [Validators.required, Validators.min(0)]],
    });

    if (this.isEditMode) {
      this.isLoading = true;
      this.inventoryService.getInventoryById(this.inventoryId!).subscribe({
        next: (res: any) => {
          this.inventoryForm.patchValue({
            productId: res.product?.id || res.productId,
            warehouseId: res.warehouse?.id || res.warehouseId,
            quantityOnHand: res.quantityOnHand,
            quantityReserved: res.quantityReserved
          });
          this.isLoading = false;
        },
        error: () => {
          Swal.fire('Erreur', 'Impossible de charger le stock', 'error');
          this.router.navigate(['/admin/inventory']);
        }
      });
    }
  }

  onSubmit() {
    if (this.inventoryForm.invalid) return;

    const payload = this.inventoryForm.value;
    this.isLoading = true;

    const request = this.isEditMode
      ? this.inventoryService.updateInventory(this.inventoryId!, payload)
      : this.inventoryService.createInventory(payload);

    request.subscribe({
      next: () => {
        Swal.fire('Succès', 'Stock enregistré avec succès', 'success');
        this.router.navigate(['/admin/inventory']);
      },
      error: (err : any) => {
        console.error(err);
        Swal.fire('Erreur', err.error?.message || 'Une erreur est survenue', 'error');
        this.isLoading = false;
      }
    });
  }
}