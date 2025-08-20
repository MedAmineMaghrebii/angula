
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cheque } from '../models/cheque';
import { EtatCheque } from '../models/etat-cheque.enum';

@Injectable({
  providedIn: 'root'
})
export class ChequeserviceService {

  private apiUrl = 'http://localhost:8080/api/cheque';  // L'URL de ton API Spring Boot

  constructor(private http: HttpClient) {}

  // Récupérer tous les chèques d'un carnet
  getChequesByCarnet(idCarnet: number): Observable<Cheque[]> {
    return this.http.get<Cheque[]>(`${this.apiUrl}/cheques/carnet/${idCarnet}`);
  }
changerEtatCheque(numero: string, nouvelEtat: EtatCheque): Observable<Cheque> {
    const params = new HttpParams().set('nouvelEtat', nouvelEtat);
    return this.http.put<Cheque>(`${this.apiUrl}/${numero}/etat`, null, { params });
  }
  // Récupérer l'URL du QR code pour un chèque spécifique
  getQrCodeUrl(numero: string): string {
    return `${this.apiUrl}/cheques/qr/${numero}`;
  }
  getChequeById(numero: string): Observable<Cheque> { 
    return this.http.get<Cheque>(`${this.apiUrl}/${numero}`);
  }
 // Récupérer les statistiques des chèques par état pour un carnet spécifique
getChequesStatistiquesParEtatPourCarnet(idCarnet: number): Observable<{ [key: string]: number }> {
  return this.http.get<{ [key: string]: number }>(`${this.apiUrl}/cheques/statistiques/${idCarnet}`);
}

}

