import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientId } from '../models/client-id';
import { DemandeCarnetCheque } from '../models/demande-carnet-cheque';
import { CarnetCheque } from '../models/carnet-cheque';
import { OffreCarnet } from '../models/offre-carnet';
import { Client } from '../models/client';

@Injectable({
  providedIn: 'root' // Déclare le service comme disponible dans toute l'application
})
export class DemandeCarnetChequeService {
  private apiUrl = 'http://localhost:8080/api/demandes'; // ✔️ correspond au @RequestMapping

  constructor(private http: HttpClient) {}

  // 🔹 Créer une demande + carnet si éligible
  creeCarnetEtOuDemande(clientId: ClientId): Observable<CarnetCheque | null> {
    return this.http.post<CarnetCheque | null>(`${this.apiUrl}/creer`, clientId);
  }

  // 🔹 Vérifier éligibilité et obtenir offre
  verifierEligibiliteEtGetOffre(clientId: ClientId): Observable<OffreCarnet | null> {
    return this.http.post<OffreCarnet | null>(`${this.apiUrl}/verifier-eligibilite`, clientId);
  }

  // 🔹 Obtenir toutes les demandes
  getAllDemandes(): Observable<DemandeCarnetCheque[]> {
    return this.http.get<DemandeCarnetCheque[]>(`${this.apiUrl}/all`,); // car @GetMapping sans suffixe
  }

  // 🔹 Obtenir les demandes par client
  getDemandesParClient(clientId: ClientId): Observable<DemandeCarnetCheque[]> {
    return this.http.post<DemandeCarnetCheque[]>(`${this.apiUrl}/par-client`, clientId);
  }

  // 🔹 Changer le statut d’une demande
  changerStatut(idDemande: number, nouveauStatut: string): Observable<DemandeCarnetCheque> {
    const params = new HttpParams().set('nouveauStatut', nouveauStatut);
    return this.http.put<DemandeCarnetCheque>(`${this.apiUrl}/${idDemande}/changer-statut`, null, { params });
  }

  // 🔹 Vérifier si le client est dans la période de validité (≥30 jours)
  verifierPeriodeDeValidite(clientId: ClientId): Observable<boolean> {
    // Utiliser POST pour envoyer l'objet clientId dans le corps de la requête
    return this.http.post<boolean>(`${this.apiUrl}/verifie`, clientId);
  }

  // 🔹 Obtenir la dernière demande d’un client
  getDerniereDemande(clientId: ClientId): Observable<DemandeCarnetCheque | null> {
    return this.http.post<DemandeCarnetCheque | null>(`${this.apiUrl}/derniere`, clientId);
  }
// 🔹 V
verifierDemandeDerogation(clientId: ClientId): Observable<boolean> {
  return this.http.post<boolean>(`${this.apiUrl}/verifier-derogation`,   clientId );
}

}
