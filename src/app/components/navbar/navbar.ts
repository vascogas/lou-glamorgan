import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  // Signal pour gérer l'état du menu mobile
  private menuOpen = signal(false);

  // Getter pour accéder à l'état du menu
  isMenuOpen() {
    return this.menuOpen();
  }

  // Toggle le menu mobile
  toggleMenu() {
    this.menuOpen.update(value => !value);
  }

  // Ferme le menu mobile
  closeMenu() {
    this.menuOpen.set(false);
  }
}