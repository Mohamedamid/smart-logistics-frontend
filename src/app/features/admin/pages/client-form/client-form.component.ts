import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClientService, ClientRequest, Client } from '../../../../api/client.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.scss']
})
export class ClientFormComponent implements OnInit {
  clientForm: FormGroup;
  isEditMode = false;
  clientId?: number;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.clientForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: [''] 
    });
  }

  ngOnInit(): void {
    this.clientId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.clientId) {
      this.isEditMode = true;
      this.clientForm.get('password')?.clearValidators();
      this.clientForm.get('password')?.updateValueAndValidity();
      
      this.loadClientData(this.clientId);
    } else {
      this.clientForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.clientForm.get('password')?.updateValueAndValidity();
    }
  }

  loadClientData(id: number) {
    this.isLoading = true;
    this.clientService.getById(id).subscribe({
      next: (client: Client) => {
        this.clientForm.patchValue({
          name: client.name,
          email: client.email
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Impossible de charger les données du client.';
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (this.clientForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    
    const formValue = this.clientForm.value;

    const clientRequest: ClientRequest = {
      name: formValue.name,
      email: formValue.email,
      password: formValue.password
    };

    if (this.isEditMode && this.clientId) {
      this.clientService.update(this.clientId, clientRequest).subscribe({
        next: () => {
          Swal.fire('Succès', 'Client mis à jour', 'success');
          this.router.navigate(['/admin/clients']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Erreur lors de la modification.';
          this.isLoading = false;
        }
      });
    } else {
      this.clientService.create(clientRequest).subscribe({
        next: () => {
          Swal.fire('Succès', 'Client et Compte Utilisateur créés !', 'success');
          this.router.navigate(['/admin/clients']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = err.error?.message || 'Erreur lors de la création.';
          this.isLoading = false;
        }
      });
    }
  }
}