import { Injectable } from '@angular/core';
import { Agence } from '../models/agence.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { CompteUtilisateur } from '../models/compte-utilisateur';

@Injectable({
  providedIn: 'root'
})
export class AgenceServiceService {
  private apiUrl = 'http://localhost:8080/api/agences';

  constructor(private http: HttpClient) {}

  ajouterAgence(agence: Agence): Observable<Agence> {
    return this.http.post<Agence>(`${this.apiUrl}/ajouter`, agence);
  }

  getAllAgences(): Observable<Agence[]> {
    return this.http.get<Agence[]>(`${this.apiUrl}/all`);
  }

  modifierAgence(agence: Agence): Observable<Agence> {
    return this.http.put<Agence>(`${this.apiUrl}/modifier`, agence);
  }
  getAgenceById(id: number): Observable<Agence> {
    return this.http.get<Agence>(`${this.apiUrl}/${id}`);
  }

  getAgenceByCompte(compte: CompteUtilisateur): Observable<Agence> {
    return this.http.post<Agence>(`${this.apiUrl}/byCompte`, compte);
  }

  supprimerAgence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
