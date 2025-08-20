import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../models/client';
import { Observable } from 'rxjs';
import { ClientId } from '../models/client-id';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { CompteBancaire } from '../models/compte-bancaire';
import { Agence } from '../models/agence.model';

@Injectable({
  providedIn: 'root'
})
export class ClientServiceService { 
  private apiUrl = 'http://localhost:8080/api/clients';  // URL de base pour l'API

  constructor( private http :HttpClient) { }

  // Ajouter un client
  ajouterClient(client: Client): Observable<Client> {
    return this.http.post<Client>(`${this.apiUrl}/ajouter`, client);
  }

  // Récupérer tous les clients
  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.apiUrl}/all`);
  }
  getNombreTotalClients(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count`);
  }
  getClientById(clientId: ClientId): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${clientId.codeClient}/${clientId.numIdentite}`);
  }
  getDernierClient(): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/dernier`);
  }

  // Modifier un client
modifierClient(idClient: ClientId, clientModifie: Client): Observable<Client> {
  const url = `${this.apiUrl}/${idClient.codeClient}/${idClient.numIdentite}/modifier`;
  return this.http.put<Client>(url, clientModifie);
}


  // Supprimer un client
  supprimerClient(idClient: ClientId): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${idClient}`);
  }

  // Récupérer un client par son compte utilisateur
  getClientByCompte(compte: CompteUtilisateur): Observable<Client> {
    return this.http.post<Client>(`${this.apiUrl}/compte`, compte);
  }
getClientsByAgenceId(agence: Agence): Observable<Client[]> {
  return this.http.post<Client[]>(`${this.apiUrl}/byAgence`, agence);
}
  getClientByCompteBancaire(compteBancaire: CompteBancaire): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/byCompteBancaire?compteBancaire=${compteBancaire}`);
  }
}
