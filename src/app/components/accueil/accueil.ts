import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Livre } from '../livres';
import { Article } from '../actualite/actualite';
import livresData from '../../../assets/data/livres.json';
import actuData from '../../../assets/data/actu.json';

@Component({
  selector: 'app-home',
  imports: [RouterModule, CommonModule],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil implements OnInit {
  // Récupère les 2 derniers livres
  derniersLivres: Livre[] = livresData.slice(-2).reverse();
  
  // Récupère les 3 dernières actualités
  dernieresActus: Article[] = actuData.slice(0, 2);
  
  // État du popup newsletter
  showNewsletterPopup = false;
  
  ngOnInit() {
    // Afficher le popup après 2 secondes, seulement si l'utilisateur ne l'a pas déjà fermé
    const popupClosed = localStorage.getItem('newsletterPopupClosed');
    
    if (!popupClosed) {
      setTimeout(() => {
        this.showNewsletterPopup = true;
      }, 2000);
    }
  }
  
  closeNewsletterPopup() {
    this.showNewsletterPopup = false;
    // Mémoriser que l'utilisateur a fermé le popup (valable 7 jours)
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 1);
    localStorage.setItem('newsletterPopupClosed', expirationDate.toISOString());
  }
  
  // Méthode pour obtenir la couleur du badge selon la catégorie
  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Publication': 'bg-orange-100 text-rose-600',
      'Événement': 'bg-orange-100 text-orange-700',
      'Distinction': 'bg-orange-200 text-orange-800',
      'Atelier': 'bg-orange-100 text-orange-700',
      'Média': 'bg-orange-100 text-rose-600',
      'International': 'bg-orange-100 text-orange-700'
    };
    return colors[category] || 'bg-orange-100 text-gray-600';
  }
}