import { Component } from '@angular/core';
import { IdClientService } from '../Services/id-client.service';
import { DemandeCarnetChequeService } from '../Services/demande-carnet-service.service';
import { ClientServiceService } from '../Services/client-service.service';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { CarnetChequeService } from '../Services/carnet-cheque-service.service';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';

@Component({
  selector: 'app-critere-eligibilite',
  standalone: false,
  templateUrl: './critere-eligibilite.component.html',
  styleUrl: './critere-eligibilite.component.css'
})
export class CritereEligibiliteComponent {
    page: number = 1;

  id :string =''
  critere :any
  ngOnInit(): void {
     this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
  
        // ✅ On récupère les infos client ici
        this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
          next: (compteUtilisateur) => {
            this.clientService.getClientByCompte(compteUtilisateur).subscribe({
              next: (client) => {
               
  
                this.critereservice.getCriteresByClientId(client.id).subscribe({
                  next: (critere) => {
                    this.critere = critere;
                    console.log("✅ Critère reçu :", this.critere);
                  },
                  error: (err) => {
                    console.error("❌ Erreur lors du chargement des critères", err);
                  }
                });
              }
            });
          }
        });
      }
    });}
  


  constructor(private idclient: IdClientService ,
    private demandeCarnetService :DemandeCarnetChequeService
    , private clientService :ClientServiceService ,
    private compteUtilisateurService :CompteUtilisateurService ,
    private carnetservice : CarnetChequeService  ,
    private critereservice: CritereEligibiliteService // ✅ Ajouter ici

  ) {
    
    
   

  
}
}
