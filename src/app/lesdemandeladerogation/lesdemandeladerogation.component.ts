import { Component, OnInit } from '@angular/core';
import { DemandeDerogationService } from '../Services/demandederogationservice.service';
import { IdClientService } from '../Services/id-client.service';
import { ClientServiceService } from '../Services/client-service.service';
import { DemandeDerogation } from '../models/demande-derogation';

@Component({
  selector: 'app-lesdemandeladerogation',
  standalone: false,
  templateUrl: './lesdemandeladerogation.component.html',
  styleUrl: './lesdemandeladerogation.component.css'
})
export class LesdemandeladerogationComponent implements OnInit {
  client :any
  theDemandes: DemandeDerogation[] = []; // ✅ tableau vide au début
constructor( private demandederoga :DemandeDerogationService ,
  private  utilisateurService :IdClientService ,
  private clientservice :ClientServiceService
){

}
  ngOnInit(): void {
    this.utilisateurService.getCompte().subscribe({
      next: compte => {
        if (compte) {
          this.clientservice.getClientByCompte(compte).subscribe({
            next: (client) => {
              this.client = client;
             this.demandederoga.getDemandesByClientId(client).subscribe({  
             next:(the)=>{
              this.theDemandes= the
              console.log(the)
              console.log(client)
             }
             })
          
            },
            error: (err) => {
              console.error("Erreur lors de la récupération de l'agence :", err);
            }
          });
        }
      },
      error: (err) => {
        console.error("Erreur lors de la récupération du compte utilisateur :", err);
      }
    });
  }
}
