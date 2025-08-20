// src/app/services/compte-utilisateur.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompteUtilisateur } from '../models/compte-utilisateur';

// Importation des interfaces ou modèles (selon la structure de ton application)


@Injectable({
  providedIn: 'root'
})
export class CompteUtilisateurService {

  private apiUrl = 'http://localhost:8080/api/comptes-utilisateurs'; // L'URL de l'API

  constructor(private http: HttpClient) { }

  // Ajouter un compte utilisateur
  ajouterCompteUtilisateur(compteUtilisateur: CompteUtilisateur): Observable<CompteUtilisateur> {
    return this.http.post<CompteUtilisateur>(this.apiUrl, compteUtilisateur);
  }

  // Récupérer tous les comptes utilisateurs
  getAllComptesUtilisateurs(): Observable<CompteUtilisateur[]> {
    return this.http.get<CompteUtilisateur[]>(this.apiUrl);
  }

  // Récupérer un compte utilisateur par ID
  getCompteUtilisateurById(email: string): Observable<CompteUtilisateur> {
    return this.http.get<CompteUtilisateur>(`${this.apiUrl}/${email}`);
  }

  // Modifier un compte utilisateur
  modifierCompteUtilisateur(id: number, compteModifie: CompteUtilisateur): Observable<CompteUtilisateur> {
    return this.http.put<CompteUtilisateur>(`${this.apiUrl}/${id}`, compteModifie);
  }

  // Supprimer un compte utilisateur
  supprimerCompteUtilisateur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
