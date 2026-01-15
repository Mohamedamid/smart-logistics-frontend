import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  form: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      passwordHash: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) return;

    this.auth.register(this.form.value).subscribe({
      next: () => {
        // ✅ Success: كيطلع فالوسط ولكن كيتسد دغيا (1.5s)
        Swal.fire({
          icon: 'success',
          title: 'Compte créé avec succès !',
          text: 'Redirection vers la connexion...',
          showConfirmButton: false,
          timer: 1500,
          timerProgressBar: true,
          background: '#ffffff',
          iconColor: '#10b981', // أخضر ناصح
        }).then(() => {
          this.router.navigate(['/login']);
        });
      },
      error: (err) => {
        // ❌ Error: كيطلع Toast الفوق عليمن (أنيق جداً)
        Swal.fire({
          toast: true, // ✅ وضع الـ Toast
          position: 'top-end', // ✅ الفوق عليمن
          icon: 'error',
          title: "Échec de l'inscription",
          text: err?.error?.message || 'Veuillez vérifier vos informations',
          showConfirmButton: false, // 🚫 بلا بوطون
          timer: 3000, // ⏳ كيبقى 3 ثواني
          timerProgressBar: true,
          background: '#fff', // خلفية بيضاء
          iconColor: '#ef4444', // أيقونة حمراء
          customClass: {
            popup: 'toast-popup', // كلاس باش نزيدو ليه Shadow
          },
        });
      },
    });
  }
}
