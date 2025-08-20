import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-motde-passe-client',
  templateUrl: './motde-passe-client.component.html',
  standalone:false,
  styleUrls: ['./motde-passe-client.component.css']
})
export class MotdePasseClientComponent implements OnInit {
  email: string = '';
  mdp: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Récupérer les données depuis l'état de navigation
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras.state as { email: string, mdp: string };

    if (state) {
      this.email = state.email;
      this.mdp = state.mdp;
      console.log("Email reçu :", this.email);
      console.log("Mot de passe reçu :", this.mdp);
    } else {
      console.error("Aucune donnée reçue.");
      // Redirection ou gestion d'erreur
    }
  }
}
