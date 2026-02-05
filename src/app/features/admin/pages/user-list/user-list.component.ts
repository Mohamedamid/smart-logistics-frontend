import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService, User } from '../../../../api/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  isLoading = true;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.userService.getAll().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  deleteUser(id: number) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.delete(id).subscribe({
          next: () => {
            this.users = this.users.filter(u => u.id !== id);
            Swal.fire('Supprimé!', 'L\'utilisateur a été supprimé.', 'success');
          },
          error: () => Swal.fire('Erreur', 'Impossible de supprimer', 'error')
        });
      }
    });
  }

  toggleStatus(user: User) {
    if (!user.id) return;
    
    const newStatus = !user.active;


    let rolesPayload: string[] = [];
    
    if (user.roles && user.roles.length > 0) {
        if (typeof user.roles[0] === 'string') {
            rolesPayload = user.roles as any as string[];
        } else {
            rolesPayload = user.roles.map((r: any) => r.name);
        }
    }

    const updatedUserPayload: any = { 
        id: user.id,
        email: user.email,
        active: newStatus,
        roles: rolesPayload
    };

    this.userService.update(user.id, updatedUserPayload).subscribe({
      next: () => {
        user.active = newStatus;
        const Toast = Swal.mixin({
          toast: true, position: 'top-end', showConfirmButton: false, timer: 2000
        });
        Toast.fire({ icon: 'success', title: 'Statut mis à jour' });
      },
      error: () => {
        Swal.fire('Erreur', 'Impossible de changer le statut', 'error');
      }
    });
  }
}