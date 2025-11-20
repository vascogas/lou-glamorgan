import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Livre } from '../livres';
import livresData from '../../../assets/data/livres.json'; // Import direct

@Component({
  selector: 'app-biblio',
  imports: [RouterModule, CommonModule],
  templateUrl: './biblio.html',
  styleUrl: './biblio.css'
})
export class Biblio {
  livres: Livre[] = livresData;
}