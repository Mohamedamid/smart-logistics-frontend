import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService, User } from '../../../../api/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  userForm: FormGroup;
  isEditMode = false;
  userId?: number;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      role: ['', [Validators.required]],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.userId) {
      this.isEditMode = true;
      this.loadUserData(this.userId);
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.updateValueAndValidity();
    } else {
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  loadUserData(id: number) {
    this.isLoading = true;
    this.userService.getById(id).subscribe({
      next: (user: User) => {
        const roleValue = (user.roles && user.roles.length > 0) 
            ? (typeof user.roles[0] === 'string' ? user.roles[0] : (user.roles[0] as any).name)
            : '';

        this.userForm.patchValue({
          email: user.email,
          active: user.active,
          role: roleValue
        });
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMessage = 'Impossible de charger l\'utilisateur.';
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    this.isLoading = true;
    const formValue = this.userForm.value;

    const userPayload: any = {
      id: this.userId,
      email: formValue.email,
      active: formValue.active,
      roles: [formValue.role] 
    };

    if (formValue.password) {
      userPayload.password = formValue.password;
    }

    if (this.isEditMode && this.userId) {
      this.userService.update(this.userId, userPayload).subscribe({
        next: () => {
          this.router.navigate(['/admin/users']);
        },
        error: (err: any) => {
          console.error(err);
          this.errorMessage = 'Erreur lors de la modification.';
          this.isLoading = false;
        }
      });
    } else {
      this.userService.create(userPayload).subscribe({
        next: () => {
          this.router.navigate(['/admin/users']);
        },
        error: (err: any) => {
          console.error(err);
          this.errorMessage = 'Erreur : Cet email existe peut-être déjà.';
          this.isLoading = false;
        }
      });
    }
  }
}