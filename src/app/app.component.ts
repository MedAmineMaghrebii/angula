import { Component } from '@angular/core';
import {
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError
} from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'AngularGestionCheque';
  showSidebarAdmin = false;

  showSidebar = true;
  showSidebarAgence = true;
  isLoading = false;
  showFooter = true;  // Ajout d'une variable pour gérer l'affichage du footer

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      // Affiche le loader au début de la navigation
      if (event instanceof NavigationStart) {
        this.isLoading = true;
      }

      // Cache le loader après un petit délai pour simuler un chargement
      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        setTimeout(() => {
          this.isLoading = false;
        }, 500); // délai de 500 ms
      }

      // Gestion de la sidebar
      if (event instanceof NavigationEnd) {
        const hiddenRoutes = [
          '/Accueil',
          '/',
          '/Agence',
          '/traitementDemandederogation',
          '/AllDemandeDerogation',
          '/forgetPassword',
          '/Lesreservation',
          
        ];
        this.showSidebar = !hiddenRoutes.includes(event.url);
        this.showSidebarAgence =
          event.url === '/Agence' ||
  event.url.includes('/TraiteCheque/') ||
             event.url.includes('/ModifierClient/') ||
  event.url.includes('/traitementDemandederogation/') ||

event.url.includes('/AjouterCritere/') ||
 event.url.includes('/ModifierCritere/') ||
                    event.url === '/ajouteClient' ||
          event.url === '/CritereEligibilite' ||

          event.url === '/traitementDemandederogation' ||
          event.url === '/AllDemandeDerogation'||
                    event.url === '/LesClients'||
                    event.url === '/Lesreservation';
this.showSidebarAdmin =
  ['/allAgence', '/modifierParametersCritere', '/ParametresCritereEligibilite', '/ajouteagence'].includes(event.url) ||
  event.url.includes('/editagence/');
this.showFooter = !(
  event.url === '/' ||
  event.url === '/forgetPassword' ||
  event.url === '/Agence' ||
  event.url === '/AllDemandeDerogation' ||
  event.url === '/Lesreservation' ||
  event.url === '/LesClients' ||
  event.url === '/ajouteClient' ||
  event.url === '/DemandeCarnetCheque' ||
  event.url.includes('/AjouterCritere/') ||
  event.url.includes('/ModifierCritere/') ||
  event.url.includes('/TraiteCheque/')||
    event.url.includes('/editagence/') ||
         event.url.includes('/traitementDemandederogation/') ||
             event.url.includes('/ModifierClient/') 


);
      }
    });
  }
}



















