import { Component } from '@angular/core';
import { Cheque } from '../models/cheque';
import { ChequeserviceService } from '../Services/chequeservice.service';
import { IdClientService } from '../Services/id-client.service';
import { ClientServiceService } from '../Services/client-service.service';
import { DemandeCarnetCheque } from '../models/demande-carnet-cheque';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';
import { CarnetChequeService } from '../Services/carnet-cheque-service.service';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';

@Component({
  selector: 'app-qrcodel',
  standalone: false,
  templateUrl: './qrcodel.component.html',
  styleUrl: './qrcodel.component.css'
})
export class QrcodelComponent {

  cheques: Cheque[] = [];
  idCarnet: number =0;  // Remplace par l'ID du carnet que tu veux afficher
  id :string ='' ;
  constructor(private chequeService: ChequeserviceService ,
private idclient: IdClientService ,
    private clientService :ClientServiceService ,
    private compteUtilisateurService :CompteUtilisateurService ,
    private carnetservice : CarnetChequeService  ,
  ) {}

  ngOnInit(): void {
    this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
  
        this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
          next: (compteUtilisateur) => {
            this.clientService.getClientByCompte(compteUtilisateur).subscribe({
              next: (client) => {
                this.carnetservice.getDernierCarnetParClient(client.id).subscribe({
                  next: (lecarnet) => {
                    this.idCarnet = lecarnet.idCarnetCheque!;
  
                    // ✅ Maintenant que l’idCarnet est prêt, on peut charger les chèques
                    this.chequeService.getChequesByCarnet(this.idCarnet).subscribe({
                      next: (data) => {
                        this.cheques = data;
                      }
                    });
                  }
                });
              }
            });
          }
        });
      }
    });
  }
  
    
     

  getQrCodeUrl(numero: string): string {
    return this.chequeService.getQrCodeUrl(numero);
  }
}
