import { Component, OnInit } from '@angular/core';
import { DemandeDerogationService } from '../../Services/demandederogationservice.service';
import { DemandeDerogation } from '../../models/demande-derogation';
import { IdClientService } from '../../Services/id-client.service';
import { AgenceServiceService } from '../../Services/agence-service.service';

@Component({
  selector: 'app-traite-demande',
  standalone: false,
  templateUrl: './traite-demande.component.html',
  styleUrl: './traite-demande.component.css'
})
export class TraiteDemandeComponent implements OnInit {
   lesDerogation :DemandeDerogation[] = [];
   agence :any
     page: number = 1; // <== Ajout pour la pagination

  constructor(  private demandederogationservice :DemandeDerogationService,
    private utilisateurService :IdClientService ,
    private agenceService : AgenceServiceService
   ){
  
  }

  ngOnInit(): void {
    this.utilisateurService.getCompte().subscribe({
      next: compte => {
        if (compte) {
          this.agenceService.getAgenceByCompte(compte).subscribe({
            next: agence => {this.agence = agence
              console.log(agence)
            },
            error: err => console.error("Erreur lors de la récupération de l'agence :", err)
          });
        }
      },
      error: err => console.error("Erreur lors de la récupération du compte utilisateur :", err)
    });
    this.trouveToutDerogation()
  }
trouveToutDerogation() {
  this.demandederogationservice.getAllDemandes().subscribe({
    next: (lesdemande) => {
      if (this.agence && this.agence.idAgence) {
        // Filtrer selon idAgence
        this.lesDerogation = lesdemande.filter(d => 
          d.client && 
          d.client.agence && 
          d.client.agence.idAgence === this.agence.idAgence
        );
      } else {
        this.lesDerogation = []; // Pas d'agence trouvée, pas de demandes
      }
    },
    error: err => {
      console.error("Erreur lors de la récupération des demandes de dérogation :", err);
    }
  });
}

}
