import { Component, OnInit } from '@angular/core';
import { IdClientService } from '../Services/id-client.service';
import { ClientServiceService } from '../Services/client-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientId } from '../models/client-id';
import { CarnetChequeService } from '../Services/carnet-cheque-service.service';
import { ChequeserviceService } from '../Services/chequeservice.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ValidationChequeService } from '../Services/validation-cheque-service.service';
import { EtatCheque } from '../models/etat-cheque.enum';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-le-traite-cheque',
  standalone: false,
  templateUrl: './le-traite-cheque.component.html',
  styleUrl: './le-traite-cheque.component.css'
})
export class LeTraiteChequeComponent implements OnInit {
  dateExpiration: Date | null = null;
chequetrouve :any  ;
email :string ='';
plafond :number =0
carnet:any
  idCompteUtilisateur :number =0; 
  clientApplication :any ;
  codeClientCheque :number =0 ;
  identiteClientCheque :number =0 ; 
  chequeForm = new FormGroup({
    montant: new FormControl(
      null, // valeur initiale
      [Validators.required, Validators.min(1)] // validateurs
    )
  });
  numerocheque : number =0;
  clientidCheque: any ;
  clientdecheque :any ;
 constructor( private idclientservice : IdClientService
  ,private clientService : ClientServiceService ,
  private route: ActivatedRoute ,
  private carnetservice :CarnetChequeService ,
  private chequeservice :ChequeserviceService,
  private routee :Router ,
  private validateService : ValidationChequeService ,
  private snackBar: MatSnackBar


 ){

 }    
 ngOnInit(): void {
  this.route.queryParams.subscribe(params => {
   this.codeClientCheque = params['idClient'];  
   this.numerocheque = params['idCheque'];
   this.identiteClientCheque = params['identite'];
   this.clientidCheque = new ClientId( this.codeClientCheque, this.identiteClientCheque );
    console.log('Reçu via queryParams :');
    console.log('ID Client:',   this.codeClientCheque);
    console.log('ID Chèque:',  this.numerocheque);
    console.log('Identité:', this.identiteClientCheque);

    // Tu peux les utiliser directement ou les stocker dans des variables
  });
  this.idclientservice.getCompte().subscribe({
    next: (compte) => {
      if (compte) {
        this.email = compte.email;
        console.log('ID Utilisateur :', this.idCompteUtilisateur);

        this.clientService.getClientByCompte(compte).subscribe({
          next: (client) => {
            console.log('Client récupéré :', client);
            this.clientApplication = client;
            this.validateService.setClientApplication(client);
          },
          error: (err) => {
            console.error('Erreur lors de la récupération du client :', err);
          }
        });

      } else {
      }
    },
    error: (err) => {
      console.error('Erreur lors de la récupération du compte :', err);
    }
  });
  this.loadhtml();
 
}

loadhtml() {
  this.clientService.getClientById(this.clientidCheque).subscribe({
    next: (clientdecheque) => {
      this.clientdecheque = clientdecheque;
      this.validateService.setClientDeCheque(clientdecheque);
      this.carnetservice.getDernierCarnetParClient(clientdecheque.id).subscribe({
        next: (carnet) => {
          this.carnet=carnet
          this.plafond=carnet.plafondParCheque
          console.log( "le carnet est ",carnet.dateExpiration)
          this.dateExpiration = new Date(carnet.dateExpiration); // Assurez-vous que c'est un objet Date

          this.chequeservice.getChequesByCarnet(carnet.idCarnetCheque!).subscribe({
            next: (cheques) => {
              const chequeTrouve = cheques.find((cheque: any) => cheque.numero == this.numerocheque);
              
              if (chequeTrouve) { 
                this.validateService.setChequeTrouve(chequeTrouve);
                this.chequeForm.get('montant')?.setValidators([
                  Validators.required,
                  Validators.min(1),  
                ]);
                this.chequeForm.get('montant')?.updateValueAndValidity();

                console.log('Chèque trouvé :', chequeTrouve);
                this.chequetrouve = chequeTrouve ;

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







valide() {
 

 const aujourdHui = new Date();
aujourdHui.setHours(0, 0, 0, 0);

// Date d’expiration = date d’émission + 1 an
const carnetExpiration = new Date(this.chequetrouve.dateEmission);
carnetExpiration.setHours(0, 0, 0, 0);

const apres1an = new Date(carnetExpiration);
apres1an.setFullYear(apres1an.getFullYear() + 1);

// Comparaison
if (aujourdHui > apres1an) {
  this.snackBar.open('Le carnet de chèques est expiré.', 'Fermer', {
    duration: 8000,
    verticalPosition: 'top',
    horizontalPosition: 'center'
  });

  this.routee.navigate(['/scanne']);
  return;
}

  const montantValue = this.chequeForm.get('montant')?.value;

  if (this.clientdecheque.compteBancaire.solde<montantValue!) {
    this.snackBar.open('Le montant saisi est supérieur au solde disponible du compte de l"expediteur ', 'Fermer', {
  duration: 12000 ,
   verticalPosition: 'top', // ou 'bottom'
  horizontalPosition: 'center' // ou 'left', 'right'
});
    this.routee.navigate(['/scanne']);
    return;
  }
  if (!this.chequetrouve) {
    this.snackBar.open('Aucun chèque trouvé pour valider.', 'Fermer', {
  duration: 8000 ,
   verticalPosition: 'top', // ou 'bottom'
  horizontalPosition: 'center' // ou 'left', 'right'
});
    this.routee.navigate(['/scanne']);
    return;
  }

  if (this.chequetrouve.etat !== EtatCheque.NON_SORTI) {
        this.snackBar.open('Ce chèque a déjà été traité et ne peut pas être validé', 'Fermer', {
  duration: 8000 ,
   verticalPosition: 'top', // ou 'bottom'
  horizontalPosition: 'center' // ou 'left', 'right'
});
    this.routee.navigate(['/scanne']);
    return;
  }

  if (!montantValue || montantValue > this.plafond) {
    this.snackBar.open('Veuillez entrer un montant valide inférieur à' + this.plafond, 'Fermer', {
  duration: 8000 ,
   verticalPosition: 'top', // ou 'bottom'
  horizontalPosition: 'center' // ou 'left', 'right'
});
    return;
  }

  // Tout est OK
  console.log('Validation réussie.');
  console.log('Montant du chèque:', montantValue);
  this.validateService.setMontantCheque(montantValue);
  this.routee.navigate(['/otpVerifie'], {
    queryParams: { email: this.clientdecheque.email }
  });
}


}