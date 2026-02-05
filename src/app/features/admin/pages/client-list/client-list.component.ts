import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientService, Client } from '../../../../api/client.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.scss']
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  isLoading = true;

  constructor(private clientService: ClientService) {}

  ngOnInit() {
    this.loadClients();
  }

  loadClients() {
    this.isLoading = true;
    this.clientService.getAll().subscribe({
      next: (data) => {
        this.clients = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        Swal.fire('Erreur', 'Impossible de charger les clients', 'error');
      }
    });
  }

  deleteClient(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cela supprimera le client ET son compte utilisateur associé !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer tout'
    }).then((result) => {
      if (result.isConfirmed) {
        this.clientService.delete(id).subscribe({
          next: () => {
            this.clients = this.clients.filter(c => c.id !== id);
            Swal.fire('Supprimé!', 'Le client a été supprimé.', 'success');
          },
          error: () => Swal.fire('Erreur', 'Impossible de supprimer', 'error')
        });
      }
    });
  }
}