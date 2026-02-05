import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class SidebarComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
  
    const token = localStorage.getItem('refreshToken') || '';

    this.auth.logout({ refreshToken: token }).subscribe({
      next: () => {
        this.performLogout();
      },
      error: () => {
        this.performLogout();
      },
    });
  }

  private performLogout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
