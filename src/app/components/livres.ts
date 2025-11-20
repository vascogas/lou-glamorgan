export interface Livre {
    id: number;
    titre: string;
    tome: number;
    saga: string;
    auteur: string;
    couverture: string;
    images: string[]; 
    synopsis: string;
    synopsisComplet?: string;
    annee: number;
    pages?: number;
    editeur?: string;
    isbn?: string;
    prix: number;
    devises?: string;
    note?: number;
    avis?: number;
    genresPrincipaux?: string[];
    langue?: string;
    amazonUrl?: string;
    avisLecteurs?: AvisLecteur[];
    tousLesAvisUrl: string;
}

export interface AvisLecteur {
    auteur: string;
    note: number;
    date: string;
    titre: string;
    contenu: string;
}
  

  