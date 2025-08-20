import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CriteresEligibilite } from '../models/criteres-eligibilite'; // Assure-toi que le modèle est correctement importé
import { ClientId } from '../models/client-id';

@Injectable({
  providedIn: 'root'
})
export class CritereEligibiliteService {

  private baseUrl = 'http://localhost:8080/criteresEligibilite'; // URL de ton API backend

  constructor(private http: HttpClient) { }

  // Ajouter des critères d'éligibilité
  ajouterCriteres(criteres: CriteresEligibilite): Observable<CriteresEligibilite> {
    return this.http.post<CriteresEligibilite>(`${this.baseUrl}`, criteres);
  }

  // Récupérer tous les critères d'éligibilité
  getAllCriteres(): Observable<CriteresEligibilite[]> {
    return this.http.get<CriteresEligibilite[]>(`${this.baseUrl}`);
  }
  getCriteresByClientId(clientId: ClientId): Observable<CriteresEligibilite> {
    const { codeClient, numIdentite } = clientId;
    return this.http.get<CriteresEligibilite>(`${this.baseUrl}/${codeClient}/${numIdentite}`);
  }

  // Modifier les critères d'éligibilité
  modifierCriteres(codecritere: number, criteres: CriteresEligibilite): Observable<CriteresEligibilite> {
    return this.http.put<CriteresEligibilite>(`${this.baseUrl}/${codecritere}`, criteres);
  }

  // Supprimer les critères d'éligibilité
  supprimerCriteres(clientId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${clientId}`);
  }
}
