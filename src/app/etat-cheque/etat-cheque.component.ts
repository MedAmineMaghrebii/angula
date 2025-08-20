import { Component, OnInit } from '@angular/core';
import { ChequeserviceService } from '../Services/chequeservice.service';
import { IdClientService } from '../Services/id-client.service';
import { ClientServiceService } from '../Services/client-service.service';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { CarnetChequeService } from '../Services/carnet-cheque-service.service';
import { Cheque } from '../models/cheque';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';
import { EtatCheque } from '../models/etat-cheque.enum';

@Component({
  selector: 'app-etat-cheque',
  standalone: false,
  templateUrl: './etat-cheque.component.html',
  styleUrls: ['./etat-cheque.component.css']
})
export class EtatChequeComponent implements OnInit {
  cheques: Cheque[] = [];
  chequesFiltres : Cheque[] = [];
  idCarnet: number = 0;
  id: string = '';
  page: number = 1;

  constructor(
    private chequeService: ChequeserviceService,
    private idclient: IdClientService,
    private clientService: ClientServiceService,
    private compteUtilisateurService: CompteUtilisateurService,
    private carnetservice: CarnetChequeService
  ) {}

  getEtatLabel(etat: EtatCheque): string {
    switch (etat) {
      case EtatCheque.NON_SORTI: return 'NON_SORTI';
      case EtatCheque.EMIS: return 'Émis';
      case EtatCheque.PAYE: return 'Payé';
      case EtatCheque.REJETE: return 'Rejeté';
      case EtatCheque.ANNULE: return 'Annulé';
      default: return etat;
    }
  }
getNombreParEtat(etat: string): number {
  return this.cheques.filter(cheque => cheque.etat === etat).length;
}
getNombreTotal(): number {
  return this.cheques.length;
}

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
                    this.chequeService.getChequesByCarnet(this.idCarnet).subscribe({
                      next: (data) => {
                        this.cheques = data;
                          this.chequesFiltres = data; // On initialise avec tous les chèques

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
  filtrerParEtat(etat: string): void {
  this.page = 1; // Remettre à la première page à chaque filtre
  if (etat === 'TOUS') {
    this.chequesFiltres = this.cheques;
  } else {
    this.chequesFiltres = this.cheques.filter(cheque => cheque.etat === etat);
  }
}
}
