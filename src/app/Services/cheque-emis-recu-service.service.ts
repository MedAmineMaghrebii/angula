import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ChequeEmisRecu } from '../models/cheque-emis-recu';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChequeEmisRecuService {

  private apiUrl = 'http://localhost:8080/api/cheques-emis-recus';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ChequeEmisRecu[]> {
    return this.http.get<ChequeEmisRecu[]>(this.apiUrl);
  }
       
  getById(id: number): Observable<ChequeEmisRecu> {
    return this.http.get<ChequeEmisRecu>(`${this.apiUrl}/${id}`);
  }

  create(cheque: ChequeEmisRecu): Observable<ChequeEmisRecu> {
    return this.http.post<ChequeEmisRecu>(this.apiUrl, cheque);
  }

  update(id: number, cheque: ChequeEmisRecu): Observable<ChequeEmisRecu> {
    return this.http.put<ChequeEmisRecu>(`${this.apiUrl}/${id}`, cheque);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
