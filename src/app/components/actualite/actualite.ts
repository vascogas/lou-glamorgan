import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import actuData from '../../../assets/data/actu.json'; // Import direct

export interface Article {
  id: number;
  date: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  lien: string;
}

@Component({
  selector: 'app-actualite',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './actualite.html',
  styleUrl: './actualite.css'
})
export class Actualite {
  articles: Article[];

  constructor() {
    this.articles = actuData as Article[];
  }

  // Méthode helper pour obtenir la couleur du badge selon la catégorie
  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Publication': 'text-rose-600 bg-rose-50',
      'Événement': 'text-orange-600 bg-orange-50',
      'Distinction': 'text-rose-700 bg-rose-100',
      'Atelier': 'text-orange-700 bg-orange-100',
      'Média': 'text-rose-600 bg-rose-50',
      'International': 'text-orange-600 bg-orange-50'
    };
    return colors[category] || 'text-gray-600 bg-gray-50';
  }
}