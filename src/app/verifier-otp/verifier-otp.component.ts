import { Component, OnInit } from '@angular/core';
import { OtpService } from '../Services/otp-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ValidationChequeService } from '../Services/validation-cheque-service.service';
import { ReservationService } from '../Services/reservationservice.service';
import { Reservation } from '../models/reservation';
import { ChequeEmisRecu } from '../models/cheque-emis-recu'; // modèle combiné
import { switchMap } from 'rxjs';
import { ChequeEmisRecuService } from '../Services/cheque-emis-recu-service.service';
import { ChequeserviceService } from '../Services/chequeservice.service';
import { EtatCheque } from '../models/etat-cheque.enum';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-verifier-otp',
  standalone: false,
  templateUrl: './verifier-otp.component.html',
  styleUrl: './verifier-otp.component.css'
})
export class VerifierOtpComponent implements OnInit {
  email: string = '';

  otpSent: boolean = false;
  message: string = '';
  messageerreur  :string = '';
  montantCheque: number | null = null;
  applicationclient: any;
  clientcheque: any;
  cheque: any;

  formOtp = new FormGroup({
    otp: new FormControl(
      null,
      [Validators.required, Validators.minLength(6), Validators.maxLength(6)]
    )
  });

  constructor(
    private otpService: OtpService,
    private activeroute: ActivatedRoute,
    private validatecheque: ValidationChequeService,
    private chequeservice: ChequeserviceService,
    private reservationservice: ReservationService ,
      private snackBar: MatSnackBar,
      private route : Router

  ) {}

  ngOnInit(): void {
    this.activeroute.queryParams.subscribe(params => {
      this.email = params['email'];
    });
this.montantCheque = this.validatecheque.getMontantCheque();

    this.cheque = this.validatecheque.getChequeTrouve();
    this.applicationclient = this.validatecheque.getClientApplication();
    this.clientcheque = this.validatecheque.getClientDeCheque();
  }

  sendOtp() {
    if (!this.email) {
      this.message = "Veuillez entrer votre adresse e-mail.";
      return;
    }

    this.otpService.sendOtp(this.email).subscribe(
      response => {
        this.otpSent = true;
        this.message = response;
      },
      error => {
        this.message = "Erreur lors de l'envoi de l'OTP.";
      }
    );
  }











 verifyOtp() {
  const otpValue = this.formOtp.get('otp')?.value;

  if (!otpValue) {
    this.message = "Veuillez entrer l'OTP.";
    return;
  }

  this.otpService.verifyOtp(this.email, otpValue).pipe(
    switchMap((response) => {
      this.message = response;

      // Étape 1 : Mettre à jour l'état du chèque
      return this.chequeservice.changerEtatCheque(this.cheque.numero,EtatCheque.EMIS );
    }),
    switchMap((chequeMisAJour) => {
      // Étape 2 : Créer la réservation avec le chèque mis à jour
      const reservation = new Reservation(
        chequeMisAJour,
        this.applicationclient,
        this.clientcheque,
        new Date(),
          this.montantCheque! ,
          false
        
      );
      return this.reservationservice.createReservation(reservation);
    })
  ).subscribe({
    next: () => {
            this.validatecheque.clear();
            this.snackBar.open('Votre reservation de la chèque  est validée. Merci de vous rendre à votre agence pour l’encaissement dans un délai de 8 jours ouvrables.', 'Fermer', {
  duration:12000 ,
   verticalPosition: 'top', // ou 'bottom'
  horizontalPosition: 'center' // ou 'left', 'right'
});

this.route.navigate(['/etatCheque'])
    },
    error: (err) => {
    this.messageerreur = "Le OTP est incorrect "
    this.message=''
    }
  });
}



}

