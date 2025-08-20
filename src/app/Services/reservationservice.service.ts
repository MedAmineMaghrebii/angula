import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

   private apiUrl = 'http://localhost:8080/api/reservations'; // adapte le port si nécessaire

  constructor(private http: HttpClient) {}

  createReservation(reservation: Reservation): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, reservation);
  }

  getReservation(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.apiUrl}/${id}`);
  }

  getReservationsBeneficiaires(idAgence: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/${idAgence}/reservations-beneficiaires`);
  }

  getAllReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl);
  }
  getByBeneficiaireNumIdentite(numIdentite: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/beneficiaire/${numIdentite}`);
  }

  getByExpediteurNumIdentite(numIdentite: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/expediteur/${numIdentite}`);
  }
 updateReservation(id: number): Observable<Reservation> {
  return this.http.put<Reservation>(`${this.apiUrl}/${id}`, null);
}


  deleteReservation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
