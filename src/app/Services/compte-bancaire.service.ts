import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompteBancaire } from '../models/compte-bancaire';

@Injectable({
  providedIn: 'root'
})
export class CompteBancaireService {

  private apiUrl = 'http://localhost:8080/api/comptes'; // Assure-toi que l'URL correspond à ton backend

  constructor(private http: HttpClient) {}

  getAllComptes(): Observable<CompteBancaire[]> {
    return this.http.get<CompteBancaire[]>(this.apiUrl);
  }

  getCompteById(id: number): Observable<CompteBancaire> {
    return this.http.get<CompteBancaire>(`${this.apiUrl}/${id}`);
  }

  ajouterCompte(compte: CompteBancaire): Observable<CompteBancaire> {
    return this.http.post<CompteBancaire>(this.apiUrl, compte);
  }

  modifierCompte(id: number, compte: CompteBancaire): Observable<CompteBancaire> {
    return this.http.put<CompteBancaire>(`${this.apiUrl}/${id}`, compte);
  }

  supprimerCompte(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
