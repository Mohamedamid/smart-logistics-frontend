import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive], // ✅ Import important
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class SidebarComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    // 1. نجيبو التوكن من التخزين
    const token = localStorage.getItem('refreshToken') || '';

    // 2. كنصيفطوه للدالة (خاص يكون الاسم refreshToken مطابق لشنو كيطلب الباكاند)
    this.auth.logout({ refreshToken: token }).subscribe({
      next: () => {
        this.performLogout();
      },
      error: () => {
        // حتى إلا وقع خطأ فالسيرفر، كنخرجوه من الواجهة
        this.performLogout();
      },
    });
  }

  // دالة مساعدة باش ما نعاودوش الكود
  private performLogout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
