import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2'; // ✅ Import ضروري

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  form: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) return;

    this.auth.login(this.form.value).subscribe({
      next: (res) => {
        // تحديد المسار حسب الدور (Role)
        const roles = res.roles || [];
        let targetPath = '/unauthorized';

        if (roles.includes('ROLE_ADMIN') || roles.includes('ADMIN')) {
          targetPath = '/admin/dashboard';
        } else if (roles.includes('ROLE_CLIENT') || roles.includes('CLIENT')) {
          targetPath = '/client/dashboard';
        } else if (
          roles.includes('ROLE_WAREHOUSE_MANAGER') ||
          roles.includes('WAREHOUSE_MANAGER')
        ) {
          targetPath = '/warehouse/dashboard';
        }

        // ✅ Alert يغلق تلقائياً ويوجهك للداشبورد
        Swal.fire({
          icon: 'success',
          title: 'Bienvenue !',
          text: 'Connexion réussie',
          showConfirmButton: false, // 🚫 بدون زر
          timer: 1500, // ⏳ 1.5 ثانية
          timerProgressBar: true,
        }).then(() => {
          this.router.navigate([targetPath]);
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur de connexion',
          text: 'Email ou mot de passe incorrect',

          toast: true, // ✅ هادي هي اللي كتردها Toast
          position: 'top-end', // كطلع الفوق عليمن
          showConfirmButton: false,
          timer: 4000,
          timerProgressBar: true,
          background: '#fee2e2', // لون خلفية أحمر فاتح جداً
          iconColor: '#ef4444', // أيقونة حمراء
          customClass: {
            popup: 'toast-popup',
          },
        });
      },
    });
  }
}
