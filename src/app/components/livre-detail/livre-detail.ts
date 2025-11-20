import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Livre } from '../livres';
import livresData from '../../../assets/data/livres.json'; // Import direct

@Component({
  selector: 'app-livre-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livre-detail.html', 
})
export class LivreDetail {
  livre: Livre;
  imageActive: string = '';
  lightboxOuverte: boolean = false;
  imageLightbox: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {
    const id = Number(this.route.snapshot.params['id']);
    const livres = livresData as Livre[];
    this.livre = livres.find(l => l.id === id) || livres[0];
  }

  ngOnInit(): void {
    this.imageActive = this.livre.couverture;
    
  }
  changerImage(image: string) {
    this.imageActive = image;
  }

  ouvrirLightbox(image: string) {
    this.imageLightbox = image;
    this.lightboxOuverte = true;
  }

  fermerLightbox() {
    this.lightboxOuverte = false;
  }

  retourner() {
    this.router.navigate(['/biblio']);
  }
}