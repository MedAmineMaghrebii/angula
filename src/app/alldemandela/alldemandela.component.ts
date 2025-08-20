import { Component, OnInit } from '@angular/core';
import { DemandeCarnetCheque } from '../models/demande-carnet-cheque';
import { DemandeCarnetChequeService } from '../Services/demande-carnet-service.service';
import { IdClientService } from '../Services/id-client.service';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';
import { ClientServiceService } from '../Services/client-service.service';

@Component({
  selector: 'app-alldemandela',
  standalone: false,
  templateUrl: './alldemandela.component.html',
  styleUrls: ['./alldemandela.component.css']
})
export class AlldemandelaComponent implements OnInit {
  demandes: DemandeCarnetCheque[] = [];
  isLoading = false;
  errorMsg = '';
  id :any
client :any
  constructor(private demandeService: DemandeCarnetChequeService,
    private  idclient :IdClientService ,
    private compteUtilisateurService :CompteUtilisateurService ,
    private clientService :ClientServiceService
  ) {}
  ngOnInit(): void {
    this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
  
        // ✅ On récupère les infos client ici
        this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
          next: (compteUtilisateur) => {
            this.clientService.getClientByCompte(compteUtilisateur).subscribe({
              next: (client) => {
                this.client=client
               console.log(client)
    this.demandeService.getDemandesParClient(client.id).subscribe({
      next: (data) => {
        console.log(data)
        this.demandes = data;
      },
      error: (err) => {
        this.errorMsg = 'Erreur lors du chargement des demandes.';
        this.isLoading = false;
        console.error(err);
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


