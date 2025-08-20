import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IdClientService } from './id-client.service';
import { CompteUtilisateur } from '../models/compte-utilisateur';

@Injectable({
  providedIn: 'root'
})
export class AuthenService {
  private apiUrl = `http://localhost:8080/api/comptes-utilisateurs`;  


  constructor(private http: HttpClient , 
    private idClientservice : IdClientService
  ) { }
  ajouterCompteUtilisateur(compteUtilisateur: CompteUtilisateur): Observable<any> {
    return this.http.post<any>(this.apiUrl, compteUtilisateur);
  }

  // Récupérer tous les comptes utilisateurs
  getAllComptesUtilisateurs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Récupérer un compte utilisateur par son ID
  getCompteUtilisateurById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Modifier un compte utilisateur
  modifierCompteUtilisateur(id: number, compteModifie: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, compteModifie);
  }

  // Supprimer un compte utilisateur
  supprimerCompteUtilisateur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Login
  login(compteUtilisateur: CompteUtilisateur): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, compteUtilisateur);

  }

}
