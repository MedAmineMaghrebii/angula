import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../Services/notificationservicel.service';
import { Notification } from '../models/notification';

@Component({
  selector: 'app-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {

  notifications: Notification[] = [];
  loading = true;

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.notificationService.getAllNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur chargement notifications', error);
        this.loading = false;
      }
    });
  }
}
