import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { OrderService, OrderRequest } from '../../../../api/order.service';
import { ClientService, Client } from '../../../../api/client.service';
import { ProductService, Product } from '../../../../api/product.service';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss']
})
export class OrderFormComponent implements OnInit {
  orderForm: FormGroup;
  clients: Client[] = [];
  products: Product[] = [];
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    private clientService: ClientService,
    private productService: ProductService,
    private router: Router
  ) {
    this.orderForm = this.fb.group({
      clientId: ['', Validators.required],
      orderLines: this.fb.array([]) 
    });
  }

  ngOnInit() {
    this.loadData();
    this.addProductLine();
  }

  get orderLines() { return this.orderForm.get('orderLines') as FormArray; }

  loadData() {
    this.clientService.getAll().subscribe(data => this.clients = data);
    this.productService.getAllProducts().subscribe(data => this.products = data);
  }

  addProductLine() {
    this.orderLines.push(this.fb.group({
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    }));
  }

  removeProductLine(i: number) { this.orderLines.removeAt(i); }

  onSubmit() {
    if (this.orderForm.invalid) return;
    this.isLoading = true;

    const payload: OrderRequest = {
      clientId: Number(this.orderForm.value.clientId),
      lines: this.orderForm.value.orderLines.map((l: any) => ({
        productId: Number(l.productId),
        quantity: Number(l.quantity)
      }))
    };

    this.orderService.createOrder(payload).subscribe({
      next: (res) => {
        Swal.fire('Succès', res.message || 'Commande créée !', 'success');
        this.router.navigate(['/admin/orders']);
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Erreur', err.error?.message || 'Erreur', 'error');
        this.isLoading = false;
      }
    });
  }
}