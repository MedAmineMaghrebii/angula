import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs' ;
import { ClientId } from '../models/client-id';
import { Notification } from '../models/notification';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = 'http://localhost:8080/api/notifications';

  constructor(private http: HttpClient) { }

  // Récupérer toutes les notifications
  getAllNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.apiUrl);
  }
createNotification(clientId: ClientId, message: string): Observable<Notification> {
  const url = `${this.apiUrl}/client/create?message=${encodeURIComponent(message)}`;
  return this.http.post<Notification>(url, clientId);
}

  // Récupérer notifications par ClientId (POST avec body)
  getNotificationsByClient(clientId: ClientId): Observable<Notification[]> {
    return this.http.post<Notification[]>(`${this.apiUrl}/client`, clientId);
  }


  // Supprimer notification par ID
  deleteNotification(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
