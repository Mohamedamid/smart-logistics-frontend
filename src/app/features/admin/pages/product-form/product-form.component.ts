import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService, ProductRequest } from '../../../../api/product.service';
import { Product } from '../../../../api/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode = false;
  productId?: number;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      sku: ['', [Validators.required]],
      category: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(0.1)]],
    });
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.productId) {
      this.isEditMode = true;
      this.loadProductData(this.productId);
    }
  }

  loadProductData(id: number) {
    this.isLoading = true;
    this.productService.getProductById(id).subscribe({
      next: (product: Product) => {
        this.productForm.patchValue({
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: product.price,
        });
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMessage = 'Impossible de charger le produit.';
        this.isLoading = false;
      },
    });
  }

  onSubmit() {
    if (this.productForm.invalid) return;

    this.isLoading = true;
    const productData: ProductRequest = this.productForm.value;

    if (this.isEditMode && this.productId) {
      this.productService.updateProduct(this.productId, productData).subscribe({
        next: () => {
          alert('Produit mis à jour avec succès !');
          this.router.navigate(['/admin/products']);
        },
        error: (err: any) => {
          this.errorMessage = 'Erreur lors de la modification.';
          this.isLoading = false;
        },
      });
    } else {
      this.productService.createProduct(productData).subscribe({
        next: () => {
          alert('Produit ajouté avec succès !');
          this.router.navigate(['/admin/products']);
        },
        error: (err: any) => {
          this.errorMessage = 'Erreur : Ce SKU existe peut-être déjà.';
          this.isLoading = false;
        },
      });
    }
  }
}
