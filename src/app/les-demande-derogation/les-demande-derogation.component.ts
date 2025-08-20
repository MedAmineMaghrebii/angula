import { Component, OnInit } from '@angular/core';
import { DemandeDerogationService } from '../Services/demandederogationservice.service';
import { DemandeDerogation } from '../models/demande-derogation';
import { IdClientService } from '../Services/id-client.service';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';
import { ClientServiceService } from '../Services/client-service.service';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';

@Component({
  selector: 'app-les-demande-derogation',
  standalone: false,
  templateUrl: './les-demande-derogation.component.html',
  styleUrl: './les-demande-derogation.component.css'
})
export class LesDemandeDerogationComponent implements OnInit {
   id :string ='';
   critere :any
  LesDemandeDerogation : DemandeDerogation[]=[]
  constructor(private DemandeDerogationservice : DemandeDerogationService 
    , private idclient :IdClientService ,
    private compteUtilisateurService :CompteUtilisateurService ,
    private clientService : ClientServiceService ,
    private critereservice :CritereEligibiliteService
  ){

  }
ngOnInit(): void {
  this.DemandeDerogationservice.getDemandesValideesOuRejetees().subscribe({ 
    next : (ledemande)=>{
      this.LesDemandeDerogation = ledemande

    } 
  })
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
                  console.log(critere)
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
  });


























}


}
