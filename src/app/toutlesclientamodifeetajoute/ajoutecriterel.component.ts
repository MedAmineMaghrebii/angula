import { Component } from '@angular/core';
import { Client } from '../models/client';
import { ClientServiceService } from '../Services/client-service.service';
import { CritereEligibiliteComponent } from '../critere-eligibilite/critere-eligibilite.component';
import { ClientId } from '../models/client-id';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';
import { Router } from '@angular/router';
import { IdClientService } from '../Services/id-client.service';
import { AgenceServiceService } from '../Services/agence-service.service';
import { Agence } from '../models/agence.model';

@Component({
  selector: 'app-ajoutecriterel',
  standalone: false,
  templateUrl: './ajoutecriterel.component.html',
  styleUrl: './ajoutecriterel.component.css'
})
export class AjoutecriterelComponent {


  clients: Client[] = [];
  criteresMap: Map<string, boolean> = new Map(); // Clé = clientId (ex: codeClient+numIdentite), valeur = true si critère existe
agence :  any
  constructor(
    private clientService: ClientServiceService,
    private critereService: CritereEligibiliteService,
    private router : Router ,
    private clientid : IdClientService ,
    private agenceService :AgenceServiceService
  ) {}

  ngOnInit(): void {
    this.clientid.getCompte().subscribe({

      next:(compte)=>{
         if (compte) {
          this.agenceService.getAgenceByCompte(compte).subscribe({
            next: agence => {this.agence = agence
              console.log(agence)
                  this.clientService.getClientsByAgenceId(agence).subscribe(clients => {
      this.clients = clients;

      clients.forEach(client => {
        const id: ClientId = {
          codeClient: client.id.codeClient,
          numIdentite: client.id.numIdentite
        };

       this.critereService.getCriteresByClientId(id).subscribe({
  next: criteres => {
    const key = `${client.id.codeClient}-${client.id.numIdentite}`;
    this.criteresMap.set(key, true); // il a des critères
  },  
  error: () => {
    const key = `${client.id.codeClient}-${client.id.numIdentite}`;
    this.criteresMap.set(key, false); // il n’a pas de critères
  }
});

      });
    });
            },
            error: err => console.error("Erreur lors de la récupération de l'agence :", err)
          });
        }
      }
    })

  }
ajouterCriteres(client: Client): void {
  this.router.navigate(['/AjouterCritere', client.id.codeClient, client.id.numIdentite]);
}

modifierCriteres(client: Client): void {
  this.router.navigate(['/ModifierCritere', client.id.codeClient, client.id.numIdentite]);
}

hasCriteres(client: Client): boolean {
  const key = `${client.id.codeClient}-${client.id.numIdentite}`;
  return this.criteresMap.get(key) || false;
}



}
