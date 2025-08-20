import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IdClientService } from '../Services/id-client.service';

@Component({
  selector: 'app-side-bar-agence',
  templateUrl: './side-bar-agence.component.html',
  standalone :false ,
  styleUrl: './side-bar-agence.component.css'
})
export class SideBarAgenceComponent {
  isClosed = false;

  constructor(
    private idClientService: IdClientService,
    private router: Router
  ) {}

  toggleSidebar() {
    this.isClosed = !this.isClosed;
  }

  logout(event: Event) {
    event.preventDefault(); // Évite le comportement par défaut du lien
    this.idClientService.clearCompte(); // Supprime les infos du client

    // 🔒 Supprime les infos du localStorage/sessionStorage si tu les utilises
    localStorage.clear();
    sessionStorage.clear();

    // ⛔ Empêche de revenir en arrière
    history.pushState(null, '', window.location.href);
    window.onpopstate = function () {
      history.go(1);
    };

    // 🔁 Redirige vers la page de connexion
    this.router.navigate(['/']);  
  }
}
