import { Component, OnInit } from '@angular/core';

import { IdClientService } from '../Services/id-client.service';

import { ClientServiceService } from '../Services/client-service.service';

import { ActivatedRoute, Router } from '@angular/router';

import { ClientId } from '../models/client-id';

import { CarnetChequeService } from '../Services/carnet-cheque-service.service';

import { ChequeserviceService } from '../Services/chequeservice.service';

import { FormControl, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-la-validation-cheque',
  standalone: false,
  templateUrl: './la-validation-cheque.component.html',
  styleUrls: ['./la-validation-cheque.component.css'] // <-- Corrigé ici
})
export class LaValidationChequeComponent implements OnInit {

  dateExpiration: Date | null = null;
  chequetrouve: any;
  email: string = '';
  carnet: any;
  idCompteUtilisateur: string = '';
  clientApplication: any;
  codeClientCheque: number = 0;
  identiteClientCheque: number = 0;
  numerocheque: number = 0;
  clientidCheque: any;
  clientdecheque: any;

  chequeForm = new FormGroup({
    montant: new FormControl('', [
      Validators.required,
      Validators.min(1),
    ])
  });

  constructor(
    private idclientservice: IdClientService,
    private clientService: ClientServiceService,
    private route: ActivatedRoute,
    private carnetservice: CarnetChequeService,
    private chequeservice: ChequeserviceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.codeClientCheque = +params['idClient'];
      this.numerocheque = +params['idCheque'];
      this.identiteClientCheque = +params['identite'];
      this.clientidCheque = new ClientId(this.codeClientCheque, this.identiteClientCheque);

      console.log('Reçu via queryParams :');
      console.log('ID Client:', this.codeClientCheque);
      console.log('ID Chèque:', this.numerocheque);
      console.log('Identité:', this.identiteClientCheque);

      this.loadClientData();
    });
  }

  loadClientData(): void {
    this.idclientservice.getCompte().subscribe({
      next: (compte) => {
        if (compte) {
          this.email = compte.email;
          this.idCompteUtilisateur = compte.email; // j'ajoute cela car ton console.log n'était pas cohérent

          this.clientService.getClientByCompte(compte).subscribe({
            next: (client) => {
              this.clientApplication = client;
              this.loadHtml(); // Charger ensuite
            },
            error: (err) => {
              console.error('Erreur lors de la récupération du client :', err);
            }
          });

        } else {
          console.warn('Aucun compte trouvé.');
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du compte :', err);
      }
    });
  }

  loadHtml(): void {
    this.clientService.getClientById(this.clientidCheque).subscribe({
      next: (clientdecheque) => {
        this.clientdecheque = clientdecheque;

        this.carnetservice.getDernierCarnetParClient(clientdecheque.id).subscribe({
          next: (carnet) => {
            this.carnet = carnet;
            console.log('Carnet récupéré avec dateExpiration:', carnet.dateExpiration);

            this.dateExpiration = new Date(carnet.dateExpiration);

            this.chequeservice.getChequesByCarnet(carnet.idCarnetCheque!).subscribe({
              next: (cheques) => {
                const chequeTrouve = cheques.find((cheque: any) => cheque.numero === this.numerocheque);

                if (chequeTrouve) {
                  console.log('Chèque trouvé :', chequeTrouve);
                  this.chequetrouve = chequeTrouve;
                } else {
                  console.warn('Aucun chèque avec ce numéro trouvé.');
                }
              }, 
              error: (err) => {
                console.error('Erreur lors de la récupération des chèques :', err);
              }
            });

          },
          error: (err) => {
            console.error('Erreur lors de la récupération du carnet :', err);
          }
        });

      },
      error: (err) => {
        console.error('Erreur lors de la récupération du client par ID :', err);
      }
    });
  }

  valide(): void {
    console.log("Validation appelée !");
    if (this.chequeForm.valid) {
      console.log('Montant valide:', this.chequeForm.value.montant);
      // Ici tu peux envoyer les données vers le serveur pour validation
    } else {
      console.warn('Formulaire invalide.');
      this.chequeForm.markAllAsTouched();
    }
  }
}
