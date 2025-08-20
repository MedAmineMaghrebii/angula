import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DemandeDerogation } from '../models/demande-derogation';
import { CarnetCheque } from '../models/carnet-cheque';
import { ClientId } from '../models/client-id';
import { Client } from '../models/client';

@Injectable({
  providedIn: 'root'
})
export class DemandeDerogationService {

  private apiUrl = 'http://localhost:8080/api/derogations';
   // URL de l'API pour gérer les demandes de dérogation

  constructor(private http: HttpClient) { }
  getDemandesByClientId(clientId: Client): Observable<DemandeDerogation[]> {
    return this.http.post<DemandeDerogation[]>(`${this.apiUrl}/client`, clientId);
  }
    // 🔹 Get requests by customer
 
  // Créer une demande de dérogation
  createDemande(derogation: DemandeDerogation): Observable<DemandeDerogation> {
    return this.http.post<DemandeDerogation>(`${this.apiUrl}/ajoute`, derogation);
  }

  // Récupérer toutes les demandes de dérogation
  getAllDemandes(): Observable<DemandeDerogation[]> {  
    return this.http.get<DemandeDerogation[]>(this.apiUrl);
  }

  // Récupérer une demande spécifique par ID
  getDemandeById(id: number): Observable<DemandeDerogation> {
    return this.http.get<DemandeDerogation>(`${this.apiUrl}/${id}`);
  }

  // Mettre à jour le statut d'une demande à "validée" et créer un carnet de chèques
  updateStatutValide(idCarnet: number, nombrePages: number, plafond: number): Observable<CarnetCheque> {
    const params = new HttpParams()
      .set('nombrePage', nombrePages.toString())
      .set('plafond', plafond.toString());

    return this.http.put<CarnetCheque>(`${this.apiUrl}/${idCarnet}/valide`, null, { params });
  }
  

  // Mettre à jour le statut d'une demande à "refusée"
  updateStatutRefuse(id: number): Observable<CarnetCheque> {
    return this.http.put<CarnetCheque>(`${this.apiUrl}/${id}/refuse`, null);
  }

  // Supprimer une demande de dérogation
  deleteDemande(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
    // 🔹 Récupérer toutes les demandes avec statut "VALIDEE" ou "REJETEE"
    getDemandesValideesOuRejetees(): Observable<DemandeDerogation[]> {
      return this.http.get<DemandeDerogation[]>(`${this.apiUrl}/validees-ou-rejetees`);
    }
}
