import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OtpService {

  private apiUrl = 'http://localhost:8080/otp'; // ton backend

  constructor(private http: HttpClient) { }

sendOtp(email: string): Observable<string> {
  const url = `${this.apiUrl}/sendOtp/${encodeURIComponent(email)}`;
  return this.http.get(url, { responseType: 'text' });
}

verifyOtp(email: string, otp: string): Observable<string> {
  const url = `${this.apiUrl}/valideOtp/${encodeURIComponent(email)}/${encodeURIComponent(otp)}`;
  return this.http.get(url, { responseType: 'text' });
}

forgotPassword(email: string): Observable<string> {
  return this.http.post(`${this.apiUrl}/forgot-password`, { email }, { responseType: 'text' });
}

}
