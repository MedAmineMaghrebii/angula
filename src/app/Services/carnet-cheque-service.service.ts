import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client } from '../models/client';
import { ClientId } from '../models/client-id';
import { CarnetCheque } from '../models/carnet-cheque';



@Injectable({
  providedIn: 'root'
})
export class CarnetChequeService {

  private apiUrl = 'http://localhost:8080/api/carnets'; // adapte si backend a un autre port

  constructor(private http: HttpClient) { }

  // ✅ Ajouter un nouveau carnet
  ajouterCarnet(carnet: CarnetCheque): Observable<CarnetCheque> {
    return this.http.post<CarnetCheque>(`${this.apiUrl}/ajouter`, carnet);
  }

  // ✅ Récupérer un carnet par ID
  getCarnetById(id: number): Observable<CarnetCheque> {
    return this.http.get<CarnetCheque>(`${this.apiUrl}/${id}`);
  }

  // ✅ Récupérer tous les carnets
  getAllCarnets(): Observable<CarnetCheque[]> {
    return this.http.get<CarnetCheque[]>(`${this.apiUrl}/all`);
  }

  // ✅ Modifier un carnet
  modifierCarnet(id: number, carnet: CarnetCheque): Observable<CarnetCheque> {
    return this.http.put<CarnetCheque>(`${this.apiUrl}/modifier/${id}`, carnet);
  }

  // ✅ Supprimer un carnet
  supprimerCarnet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/supprimer/${id}`);
  }

  // ✅ Générer les chèques pour un carnet
  genererCheques(idCarnet: number): Observable<string> {
    return this.http.post(`${this.apiUrl}/generer/${idCarnet}`, {}, { responseType: 'text' });
  }
  getDernierCarnetParClient(clientId: ClientId): Observable<CarnetCheque> {
    const url = `${this.apiUrl}/dernier-par-client?codeClient=${clientId.codeClient}&numIdentite=${clientId.numIdentite}`;
    return this.http.get<CarnetCheque>(url);
  }  
}
