import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Accueil } from './components/accueil/accueil';
import { Auteur } from './components/auteur/auteur';
import { Biblio } from './components/biblio/biblio';
import { LivreDetail } from './components/livre-detail/livre-detail';
import { Actualite } from './components/actualite/actualite';
import { Cookies } from './pages/cookies/cookies';
import { MentionsLegales } from './pages/mentions-legales/mentions-legales';
import { PolitiqueConfidentialite } from './pages/politique-confidentialite/politique-confidentialite';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'auteur', component: Auteur },
  { path: 'biblio', component: Biblio },
  { path: 'livre/:id', component: LivreDetail },
  { path: 'actualite', component: Actualite },
  { path: 'mentions-legales', component: MentionsLegales },
  { path: 'politique-confidentialite', component: PolitiqueConfidentialite },
  { path: 'cookies', component: Cookies },
  { path: '**', redirectTo: '' },
];