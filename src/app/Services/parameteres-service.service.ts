import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ParameteresCritereEligibilite } from '../parameteres-critere-eligibilite';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParameteresServiceService {
 private baseUrl = 'http://localhost:8080/api/criteres';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ParameteresCritereEligibilite[]> {
    return this.http.get<ParameteresCritereEligibilite[]>(this.baseUrl);
  }

  getById(id: number): Observable<ParameteresCritereEligibilite> {
    return this.http.get<ParameteresCritereEligibilite>(`${this.baseUrl}/${id}`);
  }

  create(param: ParameteresCritereEligibilite): Observable<ParameteresCritereEligibilite> {
    return this.http.post<ParameteresCritereEligibilite>(this.baseUrl, param);
  }

  update(id: number, param: ParameteresCritereEligibilite): Observable<ParameteresCritereEligibilite> {
    return this.http.put<ParameteresCritereEligibilite>(`${this.baseUrl}/${id}`, param);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
