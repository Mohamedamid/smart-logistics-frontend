import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar implements OnInit { 
  
  clientName: string = 'Client';
  clientInitial: string = 'C';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        if (user.firstName && user.lastName) {
          this.clientName = `${user.firstName} ${user.lastName}`;
          this.clientInitial = user.firstName.charAt(0).toUpperCase();
        } else if (user.email) {
          this.clientName = user.email;
          this.clientInitial = user.email.charAt(0).toUpperCase();
        }
      } else {
        this.clientName = 'Client';
        this.clientInitial = 'C';
      }
    });
  }

  logout() {
    const token = localStorage.getItem('refreshToken') || '';
    
    if (!token) {
      this.performLogout();
      return;
    }

    this.authService.logout({ refreshToken: token }).subscribe({
      next: () => this.performLogout(),
      error: () => this.performLogout()
    });
  }

  private performLogout() {
    this.authService.doLogout(); 
    this.router.navigate(['/login']);
  }
}