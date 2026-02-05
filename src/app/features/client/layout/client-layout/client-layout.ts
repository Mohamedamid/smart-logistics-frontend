import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router'; 
import { Navbar } from '../components/navbar/navbar'; 
import { Footer } from '../components/footer/footer';
import { Sidebar } from '../components/sidebar/sidebar'; 

@Component({
  selector: 'app-client-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navbar, Footer, Sidebar],
  templateUrl: './client-layout.html', 
  styleUrl: './client-layout.scss',
})
export class ClientLayoutComponent {}